import React from 'react';
import { MdGroup, MdErrorOutline, MdWarning, MdInfo } from 'react-icons/md';

const IssueSummaryCards = ({ counts }) => {
  const issues = [
    { label: 'TOTAL ISSUES', value: counts?.total ?? 0, icon: MdGroup, colorClass: 'text-green-600', bgClass: 'bg-green-50/60' },
    { label: 'CRITICAL', value: counts?.critical ?? 0, icon: MdErrorOutline, colorClass: 'text-red-600', bgClass: 'bg-red-50/60' },
    { label: 'MAJOR', value: counts?.major ?? 0, icon: MdWarning, colorClass: 'text-orange-500', bgClass: 'bg-orange-50/60' },
    { label: 'MINOR', value: counts?.minor ?? 0, icon: MdInfo, colorClass: 'text-teal-600', bgClass: 'bg-teal-50/60' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden w-full lg:w-[320px] shrink-0 min-h-[160px] flex flex-col justify-center">
      <div className="grid grid-cols-2 grid-rows-2 h-full">
        {issues.map((issue, idx) => {
          const Icon = issue.icon;
          // Determine borders dynamically to form a clean 2x2 internal grid
          const borderClasses = `
            ${idx < 2 ? 'border-b' : ''} 
            ${idx % 2 === 0 ? 'border-r' : ''} 
            border-gray-100
          `;

          return (
            <div 
              key={issue.label}
              className={`flex items-center gap-3.5 p-4 hover:bg-slate-50 transition-colors duration-300 cursor-pointer ${borderClasses}`}
            >
              <div className={`p-2.5 rounded-xl ${issue.bgClass} ${issue.colorClass} shrink-0 flex items-center justify-center`}>
                <Icon className="text-xl" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider truncate">{issue.label}</span>
                <span className="text-base font-black text-gray-800 leading-tight mt-0.5">{issue.value}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IssueSummaryCards;
