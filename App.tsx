
import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Dashboard from './views/Dashboard';
import History from './views/History';
import Profile from './views/Profile';
import InspectionForm from './views/InspectionForm';
import SummaryReport from './views/SummaryReport';
import { View, Unit, HistoryRecord, InspectionResult, InspectionStatus } from './types';
import { UNITS, HISTORY_DATA } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  const [units, setUnits] = useState<Unit[]>(UNITS);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [historyRecords, setHistoryRecords] = useState<HistoryRecord[]>(HISTORY_DATA);
  const [currentReport, setCurrentReport] = useState<InspectionResult | null>(null);

  const handleUnitSelect = (unit: Unit) => {
    setSelectedUnit(unit);
    setCurrentView('INSPECTION');
  };

  const handleInspectionSubmit = (result: InspectionResult) => {
    setCurrentReport(result);
    setCurrentView('SUMMARY');
    
    // Update unit status in the dashboard list
    setUnits(prev => prev.map(u => 
      u.id === result.unitId 
        ? { ...u, status: InspectionStatus.COMPLETED, description: `נסרק היום (${result.date})` } 
        : u
    ));

    // Add to history records
    const newRecord: HistoryRecord = {
      id: `h-${Date.now()}`,
      unitName: result.unitName,
      date: result.date,
      score: result.score,
      inspector: result.inspector,
      status: result.score >= 95 ? 'excellent' : result.score >= 70 ? 'passed' : 'needs_treatment'
    };
    setHistoryRecords(prev => [newRecord, ...prev]);
  };

  const handleBackToDashboard = () => {
    setSelectedUnit(null);
    setCurrentReport(null);
    setCurrentView('DASHBOARD');
  };

  const handleResetHistory = (id: string) => {
    setHistoryRecords(prev => prev.map(record => 
      record.id === id 
        ? { ...record, score: 0, status: 'needs_treatment' as const } 
        : record
    ));
  };

  const handleResetAll = () => {
    if (confirm('האם אתה בטוח שברצונך לאפס את כל נתוני המערכת? פעולה זו תמחק את ההיסטוריה ותאפס את כל היחידות.')) {
      setUnits(UNITS.map(u => ({ ...u, status: InspectionStatus.PENDING, description: 'ממתין לסריקה' })));
      setHistoryRecords([]);
      setCurrentReport(null);
      setSelectedUnit(null);
      setCurrentView('DASHBOARD');
    }
  };

  const renderContent = () => {
    if (currentView === 'SUMMARY' && currentReport) {
      return <SummaryReport report={currentReport} onClose={handleBackToDashboard} />;
    }

    if (selectedUnit && currentView === 'INSPECTION') {
      return (
        <InspectionForm 
          unit={selectedUnit} 
          onClose={handleBackToDashboard} 
          onSubmit={handleInspectionSubmit} 
        />
      );
    }

    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard units={units} history={historyRecords} onUnitSelect={handleUnitSelect} />;
      case 'HISTORY':
        return <History records={historyRecords} onReset={handleResetHistory} />;
      case 'PROFILE':
        return <Profile onResetAll={handleResetAll} />;
      default:
        return <Dashboard units={units} history={historyRecords} onUnitSelect={handleUnitSelect} />;
    }
  };

  const getHeaderProps = () => {
    if (currentView === 'SUMMARY') {
      return { title: 'דו"ח סיכום', onBack: () => setCurrentView('INSPECTION') };
    }

    if (selectedUnit && currentView === 'INSPECTION') {
      return {
        title: `ביקורת ${selectedUnit.name}`,
        onBack: handleBackToDashboard,
        rightIcon: 'more_vert'
      };
    }

    switch (currentView) {
      case 'DASHBOARD':
        return { title: 'מסדר ניקיון מחנה', subtitle: 'בסיס סיירת גבעתי' };
      case 'HISTORY':
        return { title: 'היסטוריית ביקורות' };
      case 'PROFILE':
        return { title: 'פרופיל משתמש' };
      default:
        return { title: 'CampGuard' };
    }
  };

  return (
    <div className="min-h-screen bg-background-dark text-white select-none overflow-x-hidden rtl">
      {currentView !== 'SUMMARY' && <Header {...getHeaderProps()} />}
      
      <main className={`max-w-2xl mx-auto w-full ${currentView === 'SUMMARY' ? 'bg-white text-black min-h-screen' : ''}`}>
        {renderContent()}
      </main>

      {/* Only show bottom nav if not in sub-views */}
      {currentView !== 'INSPECTION' && currentView !== 'SUMMARY' && (
        <BottomNav currentView={currentView} onViewChange={setCurrentView} />
      )}
    </div>
  );
};

export default App;
