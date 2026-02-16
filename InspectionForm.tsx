
import React, { useState, useMemo } from 'react';
import { Unit, ItemResult, InspectionResult } from '../types';

interface InspectionFormProps {
  unit: Unit;
  onClose: () => void;
  onSubmit: (result: InspectionResult) => void;
}

const InspectionForm: React.FC<InspectionFormProps> = ({ unit, onClose, onSubmit }) => {
  const [itemResults, setItemResults] = useState<Record<string, ItemResult>>({});
  const [globalComment, setGlobalComment] = useState('');

  // Define checklists based on unit type/name
  const checklistItems = useMemo(() => {
    const plagaItems = [
      { id: 'p1', label: 'מגורי לוחמים' },
      { id: 'p2', label: 'שירותים ומקלחות' },
      { id: 'p3', label: 'משרדים' },
      { id: 'p4', label: 'פינות ישיבה' },
      { id: 'p5', label: 'מועדון' },
      { id: 'p6', label: 'מטבחון' },
      { id: 'p7', label: 'חד"כ' },
      { id: 'p8', label: 'רחבת פלגה' },
      { id: 'p9', label: 'גזרות כלליות' },
    ];

    const schoolItems = [
      { id: 's1', label: 'רחבת ביה"ס' },
      { id: 's2', label: 'כיתות לימוד' },
      { id: 's3', label: 'משרדים' },
      { id: 's4', label: 'מגורי ביה"ס הישנים' },
      { id: 's5', label: 'הכשרה צעירה' },
      { id: 's6', label: 'הכשרה ותיקה' },
    ];

    const generalItems = [
      { id: 'g1', label: 'מגורי נשות קבע' },
      { id: 'g2', label: 'מגורי אנשי קבע' },
      { id: 'g3', label: 'שירותים מקלחות' },
      { id: 'g4', label: 'מתחם קצין רכב' },
      { id: 'g5', label: 'מתחם נשקיה' },
      { id: 'g6', label: 'מתחם לוגיסטיקה' },
      { id: 'g7', label: 'מרט"פ' },
      { id: 'g8', label: 'מטבח וחדר אוכל' },
      { id: 'g9', label: 'ש.ג' },
      { id: 'g10', label: 'רחבת דגל' },
      { id: 'g11', label: 'בית כנסת' },
      { id: 'g12', label: 'חד"ת' },
      { id: 'g13', label: 'חד"ן' },
      { id: 'g14', label: 'משטח העמסה' },
      { id: 'g15', label: 'האנגר' },
    ];

    if (unit.name === 'ביה"ס') return schoolItems;
    if (unit.name === 'כללי') return generalItems;
    // Default to plaga items for Plaga A, B, C, Palsam, and Hachshara units
    return plagaItems;
  }, [unit.name]);

  const setStatus = (id: string, status: 'ok' | 'fail') => {
    setItemResults(prev => ({
      ...prev,
      [id]: {
        ...(prev[id] || { comment: '' }),
        status: prev[id]?.status === status ? null : status
      }
    }));
  };

  const setComment = (id: string, comment: string) => {
    setItemResults(prev => ({
      ...prev,
      [id]: {
        ...(prev[id] || { status: null }),
        comment
      }
    }));
  };

  const totalItems = checklistItems.length;
  const completedItemsEntries = (Object.entries(itemResults) as [string, ItemResult][]).filter(([id, res]) => 
    checklistItems.some(item => item.id === id) && res.status !== null
  );
  
  const completedCount = completedItemsEntries.length;
  const okCount = completedItemsEntries.filter(([_, res]) => res.status === 'ok').length;
  
  const progress = Math.round((completedCount / totalItems) * 100);
  const score = completedCount > 0 ? Math.round((okCount / completedCount) * 100) : 0;

  const handleSubmit = () => {
    const itemsMap: Record<string, { label: string; result: ItemResult }> = {};
    checklistItems.forEach(item => {
      itemsMap[item.id] = {
        label: item.label,
        result: itemResults[item.id] || { status: null, comment: '' }
      };
    });

    const result: InspectionResult = {
      unitId: unit.id,
      unitName: unit.name,
      date: new Date().toLocaleDateString('he-IL'),
      inspector: 'יוסי כהן', 
      score,
      items: itemsMap,
      globalComment
    };
    onSubmit(result);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-40">
      <div className="px-4 py-6 space-y-6">
        <div className="bg-surface-dark border border-border-dark rounded-2xl p-5 shadow-xl">
          <div className="flex justify-between items-end mb-3">
            <div className="flex flex-col">
              <span className="text-xs text-accent-purple/60 font-medium">התקדמות הביקורת - {unit.name}</span>
              <span className="text-3xl font-bold">{progress}%</span>
            </div>
            <span className="text-sm font-bold text-primary">{completedCount} מתוך {totalItems} נבדקו</span>
          </div>
          <div className="h-2.5 w-full bg-border-dark rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(102,15,189,0.3)]" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <h3 className="text-xl font-bold px-1 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">checklist</span>
          פרמטרים לבדיקה
        </h3>

        <div className="space-y-3">
          {checklistItems.map((item) => {
            const result = itemResults[item.id] || { status: null, comment: '' };
            return (
              <div 
                key={item.id} 
                className={`bg-surface-dark border transition-all duration-300 rounded-2xl p-4 ${
                  result.status === 'ok' ? 'border-emerald-500/30 bg-emerald-500/5' : 
                  result.status === 'fail' ? 'border-red-500/30 bg-red-500/5' : 
                  'border-border-dark'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-base font-bold text-white/90">{item.label}</span>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setStatus(item.id, 'ok')}
                      className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl border font-bold text-sm transition-all ${
                        result.status === 'ok' 
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                        : 'bg-transparent border-border-dark text-emerald-500/60 hover:bg-emerald-500/10'
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg leading-none">check_circle</span>
                      תקין
                    </button>
                    
                    <button 
                      onClick={() => setStatus(item.id, 'fail')}
                      className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl border font-bold text-sm transition-all ${
                        result.status === 'fail' 
                        ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/20' 
                        : 'bg-transparent border-border-dark text-red-500/60 hover:bg-red-500/10'
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg leading-none">cancel</span>
                      לא תקין
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute right-3 top-2.5 text-accent-purple/30 text-lg">edit_note</span>
                    <input 
                      type="text"
                      placeholder="הערה..."
                      value={result.comment}
                      onChange={(e) => setComment(item.id, e.target.value)}
                      className="w-full bg-background-dark/50 border border-border-dark rounded-xl pr-10 pl-4 py-2.5 text-sm text-white placeholder-accent-purple/30 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-3 pt-4">
           <h3 className="text-lg font-bold flex items-center gap-2">
             <span className="material-symbols-outlined text-primary">notes</span>
             סיכום והערות כלליות
           </h3>
           <textarea 
             value={globalComment}
             onChange={(e) => setGlobalComment(e.target.value)}
             className="w-full min-h-[120px] p-4 rounded-2xl bg-surface-dark border border-border-dark text-white placeholder-accent-purple/30 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none shadow-inner"
             placeholder="דגשים כלליים..."
           />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-dark via-background-dark to-transparent pt-12 z-40">
        <div className="max-w-2xl mx-auto flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 h-16 bg-surface-dark border border-border-dark text-accent-purple font-bold rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            ביטול
          </button>
          <button 
            onClick={handleSubmit}
            disabled={completedCount === 0}
            className={`flex-[2] h-16 font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all ${
              completedCount > 0 
              ? 'bg-primary text-white shadow-primary/30' 
              : 'bg-border-dark text-accent-purple/30 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined">description</span>
            הפקת דו"ח סיכום
          </button>
        </div>
      </div>
    </div>
  );
};

export default InspectionForm;
