
import React, { useState, useMemo } from 'react';
import { Unit, InspectionStatus, HistoryRecord } from '../types';

interface DashboardProps {
  units: Unit[];
  history: HistoryRecord[];
  onUnitSelect: (unit: Unit) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ units, history, onUnitSelect }) => {
  const [showAll, setShowAll] = useState(false);

  const displayedUnits = showAll ? units : units.slice(0, 4);

  const stats = useMemo(() => {
    const completedCount = units.filter(u => u.status === InspectionStatus.COMPLETED).length;
    const totalCount = units.length;
    const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const lastInspection = history.length > 0 ? history[0].date : '---';
    const remaining = totalCount - completedCount;

    return { completedCount, totalCount, progress, lastInspection, remaining };
  }, [units, history]);

  const handleStartScan = () => {
    // Select the first pending or warning unit
    const targetUnit = units.find(u => u.status === InspectionStatus.PENDING || u.status === InspectionStatus.WARNING) || units[0];
    onUnitSelect(targetUnit);
  };

  return (
    <div className="space-y-6 pb-32 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 px-4 pt-4">
        <div className="bg-surface-dark border border-border-dark rounded-2xl p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center text-accent-purple/60">
            <span className="text-xs font-bold">יחידות שהושלמו</span>
            <span className="material-symbols-outlined text-lg">fact_check</span>
          </div>
          <p className="text-3xl font-bold">{stats.completedCount}/{stats.totalCount}</p>
        </div>
        <div className="bg-surface-dark border border-border-dark rounded-2xl p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center text-accent-purple/60">
            <span className="text-xs font-bold">ביקורת אחרונה</span>
            <span className="material-symbols-outlined text-lg">calendar_today</span>
          </div>
          <p className="text-2xl font-bold mt-1 tracking-tight">{stats.lastInspection}</p>
        </div>
      </div>

      {/* Progress Card */}
      <div className="px-4">
        <div className="bg-surface-dark/50 border border-border-dark rounded-2xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-end mb-3">
            <div>
              <h2 className="text-lg font-bold">התקדמות שבועית</h2>
              <p className="text-xs text-accent-purple/60">
                {stats.remaining > 0 ? `עוד ${stats.remaining} יחידות לסיום היעד` : 'כל היעדים הושלמו!'}
              </p>
            </div>
            <span className="text-2xl font-bold text-primary">{stats.progress}%</span>
          </div>
          <div className="h-2.5 w-full bg-border-dark rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(102,15,189,0.5)] transition-all duration-1000" 
              style={{ width: `${stats.progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Grid Header */}
      <div className="flex items-center justify-between px-5">
        <h3 className="text-xl font-bold">בחירת פלגה לסריקה</h3>
        <button 
          onClick={() => setShowAll(!showAll)}
          className="text-primary text-sm font-bold flex items-center gap-1 hover:opacity-80 transition-opacity"
        >
          {showAll ? 'הצג פחות' : 'הצג הכל'}
          <span className={`material-symbols-outlined text-sm transition-transform duration-300 ${showAll ? 'rotate-90' : ''}`}>
            chevron_left
          </span>
        </button>
      </div>

      {/* Units Grid */}
      <div className="grid grid-cols-2 gap-3 px-4">
        {displayedUnits.map((unit) => (
          <button
            key={unit.id}
            onClick={() => onUnitSelect(unit)}
            className={`flex flex-col p-4 rounded-2xl border transition-all active:scale-95 text-start relative group animate-in zoom-in-95 duration-300 ${
              unit.status === InspectionStatus.WARNING 
                ? 'bg-amber-500/5 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)]' 
                : 'bg-surface-dark border-border-dark hover:border-primary/50'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl flex items-center justify-center ${
                unit.status === InspectionStatus.WARNING ? 'bg-amber-500/20 text-amber-500' : 'bg-primary/10 text-primary'
              }`}>
                <span className="material-symbols-outlined">{unit.icon}</span>
              </div>
              
              {unit.status === InspectionStatus.COMPLETED && (
                <div className="bg-primary/20 text-primary rounded-full p-0.5">
                  <span className="material-symbols-outlined text-sm fill-icon">check_circle</span>
                </div>
              )}
              {unit.status === InspectionStatus.PENDING && (
                <div className="text-accent-purple/30">
                  <span className="material-symbols-outlined text-lg">more_horiz</span>
                </div>
              )}
              {unit.status === InspectionStatus.WARNING && (
                <div className="text-amber-500 animate-pulse">
                  <span className="material-symbols-outlined text-lg fill-icon">warning</span>
                </div>
              )}
            </div>
            
            <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{unit.name}</h4>
            <p className="text-[10px] text-accent-purple/60 font-medium truncate w-full">{unit.description}</p>
          </button>
        ))}
      </div>

      {/* Primary Action */}
      <div className="fixed bottom-24 left-4 right-4 z-40">
        <button 
          onClick={handleStartScan}
          className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-3 active:scale-95 transition-all group"
        >
          <span className="material-symbols-outlined fill-icon group-hover:rotate-12 transition-transform">add_task</span>
          התחל סריקה חדשה
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
