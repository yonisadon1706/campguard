
import React, { useState, useMemo } from 'react';
import { HistoryRecord } from '../types';

interface HistoryProps {
  records: HistoryRecord[];
  onReset: (id: string) => void;
}

type FilterType = 'הכל' | 'השבוע' | 'החודש' | 'דורש טיפול';

const History: React.FC<HistoryProps> = ({ records, onReset }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('הכל');

  const filteredRecords = useMemo(() => {
    let result = records.filter(record => 
      record.unitName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const now = new Date();
    
    // Simple date parsing assuming DD/MM/YY
    const parseDate = (dateStr: string) => {
      const [day, month, year] = dateStr.split('/').map(Number);
      return new Date(2000 + year, month - 1, day);
    };

    if (activeFilter === 'השבוע') {
      const weekAgo = new Date();
      weekAgo.setDate(now.getDate() - 7);
      result = result.filter(r => parseDate(r.date) >= weekAgo);
    } else if (activeFilter === 'החודש') {
      const monthAgo = new Date();
      monthAgo.setDate(now.getDate() - 30);
      result = result.filter(r => parseDate(r.date) >= monthAgo);
    } else if (activeFilter === 'דורש טיפול') {
      result = result.filter(r => r.status === 'needs_treatment' || r.score < 70);
    }

    return result;
  }, [records, searchTerm, activeFilter]);

  const filters: FilterType[] = ['הכל', 'השבוע', 'החודש', 'דורש טיפול'];

  return (
    <div className="flex flex-col min-h-screen bg-background-dark animate-in fade-in duration-500">
      {/* Search Section */}
      <div className="p-4 space-y-4 sticky top-16 z-30 bg-background-dark/80 backdrop-blur-md border-b border-border-dark/50">
        <div className="relative">
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-accent-purple/40">search</span>
          <input 
            type="text" 
            placeholder="חיפוש לפי יחידה..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface-dark border border-border-dark rounded-xl pr-10 pl-4 py-3 text-white placeholder-accent-purple/30 focus:ring-primary focus:border-primary transition-all outline-none"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {filters.map((filter) => (
            <button 
              key={filter} 
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeFilter === filter 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'bg-surface-dark border border-border-dark text-accent-purple hover:bg-white/5'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Records List */}
      <div className="px-4 pb-32 space-y-6 pt-4">
        {filteredRecords.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-accent-purple/30 gap-4">
            <span className="material-symbols-outlined text-6xl">history_off</span>
            <p className="font-bold">אין היסטוריית ביקורות להצגה</p>
          </div>
        ) : (
          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-accent-purple/40 mb-4 px-1">
              {activeFilter} ({filteredRecords.length})
            </h2>
            <div className="space-y-3">
              {filteredRecords.map((record) => (
                <div key={record.id} className="bg-surface-dark/50 border border-border-dark rounded-2xl p-4 flex items-center justify-between hover:border-primary/40 transition-all cursor-pointer group active:scale-[0.98] relative overflow-hidden">
                  <div className="flex flex-col gap-1 flex-1">
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{record.unitName}</h3>
                    <div className="flex items-center gap-2 text-xs text-accent-purple/60">
                      <span className="material-symbols-outlined text-xs">calendar_today</span>
                      <span>{record.date}</span>
                      <span className="mx-0.5 opacity-30">•</span>
                      <span className="material-symbols-outlined text-xs">person</span>
                      <span>{record.inspector}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end gap-1.5">
                      <div className={`size-12 rounded-full border-4 flex items-center justify-center relative ${
                        record.score < 70 ? 'border-amber-500/20' : 'border-primary/20'
                      }`}>
                        <span className="text-[10px] font-black">{record.score}%</span>
                        <svg className="absolute -inset-1 size-14 rotate-[-90deg]">
                          <circle 
                            cx="28" cy="28" r="24" fill="none" 
                            stroke={record.score < 70 ? '#f59e0b' : '#660fbd'} 
                            strokeWidth="4" 
                            strokeDasharray="150.8" 
                            strokeDashoffset={150.8 - (150.8 * record.score) / 100}
                            strokeLinecap="round"
                            className="transition-all duration-1000"
                          />
                        </svg>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        record.score < 70 ? 'bg-amber-500/10 text-amber-500' : record.score >= 95 ? 'bg-primary/20 text-primary' : 'bg-primary/10 text-primary'
                      }`}>
                        {record.score === 0 ? 'לא נסרק' : record.score < 70 ? 'דורש טיפול' : record.score >= 95 ? 'מצוין' : 'עבר'}
                      </span>
                    </div>

                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('האם אתה בטוח שברצונך לאפס את הציון של ביקורת זו?')) {
                          onReset(record.id);
                        }
                      }}
                      className="p-2 text-red-500/30 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                      title="איפוס ציון"
                    >
                      <span className="material-symbols-outlined">restart_alt</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FAB */}
      <button className="fixed bottom-24 left-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group">
        <span className="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform">add</span>
      </button>
    </div>
  );
};

export default History;
