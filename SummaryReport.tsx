
import React from 'react';
import { InspectionResult, ItemResult } from '../types';

interface SummaryReportProps {
  report: InspectionResult;
  onClose: () => void;
  onPrint?: () => void;
}

const SummaryReport: React.FC<SummaryReportProps> = ({ report, onClose, onPrint }) => {
  // Fix: Explicitly cast Object.values results to avoid 'unknown' type errors during rendering
  const items = Object.values(report.items) as { label: string; result: ItemResult }[];

  return (
    <div className="flex flex-col min-h-screen bg-white text-black animate-in fade-in duration-500 overflow-y-auto pb-20">
      {/* Report Header */}
      <div className="bg-primary p-6 text-white text-center rounded-b-[40px] shadow-lg print:hidden">
        <h2 className="text-2xl font-black mb-1">דו"ח סיכום ביקורת</h2>
        <p className="opacity-80 font-medium">בסיס סיירת גבעתי</p>
      </div>

      <div className="px-6 py-8 space-y-8 max-w-lg mx-auto w-full">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">יחידה</span>
            <span className="text-lg font-bold">{report.unitName}</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">תאריך</span>
            <span className="text-lg font-bold">{report.date}</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">בודק</span>
            <span className="text-lg font-bold">{report.inspector}</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex flex-col items-center justify-center">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">ציון סופי</span>
            <span className={`text-3xl font-black ${report.score >= 90 ? 'text-emerald-600' : report.score >= 70 ? 'text-primary' : 'text-red-600'}`}>
              {report.score}
            </span>
          </div>
        </div>

        {/* Detailed Items List */}
        <div className="space-y-4">
          <h3 className="text-lg font-black border-b-2 border-primary/10 pb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">analytics</span>
            פירוט ממצאים
          </h3>
          <div className="divide-y divide-gray-100">
            {items.map((item, idx) => (
              <div key={idx} className="py-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800">{item.label}</span>
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
                    item.result.status === 'ok' ? 'bg-emerald-100 text-emerald-700' : 
                    item.result.status === 'fail' ? 'bg-red-100 text-red-700' : 
                    'bg-gray-100 text-gray-500'
                  }`}>
                    <span className="material-symbols-outlined text-sm leading-none">
                      {item.result.status === 'ok' ? 'check_circle' : item.result.status === 'fail' ? 'cancel' : 'help'}
                    </span>
                    {item.result.status === 'ok' ? 'תקין' : item.result.status === 'fail' ? 'לא תקין' : 'לא נבדק'}
                  </div>
                </div>
                {item.result.comment && (
                  <p className="text-sm text-gray-500 bg-gray-50 p-2 rounded-lg italic">
                    "{item.result.comment}"
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Global Summary */}
        {report.globalComment && (
          <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 space-y-2">
            <h3 className="text-sm font-black text-primary uppercase tracking-widest">הערות סיכום כלליות</h3>
            <p className="text-gray-700 leading-relaxed">{report.globalComment}</p>
          </div>
        )}

        {/* Signatures Mock */}
        <div className="pt-10 flex justify-between items-end border-t border-dashed border-gray-200 opacity-50">
          <div className="text-center">
            <div className="w-32 h-px bg-black mb-2 mx-auto"></div>
            <span className="text-xs font-bold">חתימת בודק</span>
          </div>
          <div className="text-center">
            <div className="w-32 h-px bg-black mb-2 mx-auto"></div>
            <span className="text-xs font-bold">חתימת מפקד</span>
          </div>
        </div>
      </div>

      {/* Fixed Footer Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-gray-100 z-50 flex gap-3 print:hidden">
        <button 
          onClick={onClose}
          className="flex-1 h-14 bg-gray-100 text-gray-600 font-bold rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          חזרה
        </button>
        <button 
          onClick={() => window.print()}
          className="flex-[2] h-14 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined">print</span>
          הדפסת דו"ח (PDF)
        </button>
      </div>
    </div>
  );
};

export default SummaryReport;
