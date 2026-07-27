import React, { useMemo } from 'react';
import { 
  MdTimeline, MdSwapCalls, MdAssignment, MdError, MdWarning, MdInfo, MdVerified 
} from 'react-icons/md';
import { categoryMaster, getAllMasterCategories } from '../data/categoryMaster';

// Marker Symbol Component to reuse in Legend Card
const MarkerSymbol = ({ type, color }) => {
  switch (type) {
    case 'red-circle':
      return <span className="w-3.5 h-3.5 rounded-full inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'orange-square':
      return <span className="w-3.5 h-3.5 inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'blue-diamond':
      return <span className="w-2.5 h-2.5 inline-block rotate-45 shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'green-triangle':
      return (
        <span 
          className="w-0 h-0 inline-block border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[12px] shrink-0"
          style={{ borderBottomColor: color }}
        />
      );
    case 'purple-x':
      return <span className="font-black text-sm leading-none shrink-0" style={{ color }}>✕</span>;
    case 'blue-star':
      return <span className="text-sm leading-none shrink-0" style={{ color }}>★</span>;
    case 'brown-circle':
      return <span className="w-3.5 h-3.5 rounded-full inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'black-plus':
      return <span className="font-black text-sm leading-none shrink-0" style={{ color }}>✚</span>;
    default:
      return <span className="w-3.5 h-3.5 rounded-full inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
  }
};

const StripChartFooter = ({ selectedCategory = 'All Categories', totalLength = 187, defects = [], counts }) => {
  
  // Resolve dynamic legend list based on selected category
  const activeLegends = useMemo(() => {
    if (selectedCategory === 'All Categories') {
      return getAllMasterCategories().legends;
    }
    return categoryMaster[selectedCategory]?.legends || [];
  }, [selectedCategory]);

  // Resolve dynamic asset rows for issue summary table based on selected category
  const activeAssets = useMemo(() => {
    if (selectedCategory === 'All Categories') {
      return getAllMasterCategories().assets;
    }
    return categoryMaster[selectedCategory]?.assets || [];
  }, [selectedCategory]);

  // Calculate dynamic issue metrics for summary table
  const categorySummary = useMemo(() => {
    return activeAssets.map(asset => {
      const assetDefects = defects.filter(d => d.assetType === asset.name);
      const total = assetDefects.length;
      const critical = assetDefects.filter(d => d.severity.toLowerCase() === 'high').length;
      const major = assetDefects.filter(d => d.severity.toLowerCase() === 'medium').length;
      const minor = assetDefects.filter(d => d.severity.toLowerCase() === 'low').length;

      return {
        name: asset.name,
        total,
        critical,
        major,
        minor
      };
    });
  }, [activeAssets, defects]);

  return (
    <div className="flex flex-col gap-6 w-full mt-4 select-none pb-8">
      
      {/* ==================== SECTION 1: THREE COLUMN CARDS ==================== */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch w-full">
        
        {/* Column 1: Legend Card */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-5 flex flex-col">
          <div>
            <h3 className="text-sm font-black text-green-700 tracking-wider uppercase mb-4 border-b border-gray-50 pb-2">
              Legend
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-wider">
                    <th className="py-2 pl-2">Symbol</th>
                    <th className="py-2 px-3">Category</th>
                    <th className="py-2 px-3">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-[11px] font-bold text-gray-600">
                  {activeLegends.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-2.5 pl-3">
                        <MarkerSymbol type={row.symbol} color={row.color} />
                      </td>
                      <td className="py-2.5 px-3 font-extrabold text-gray-700">{row.category}</td>
                      <td className="py-2.5 px-3 text-gray-500 font-medium">{row.desc}</td>
                    </tr>
                  ))}
                  {activeLegends.length === 0 && (
                    <tr>
                      <td colSpan="3" className="py-8 text-center text-xs text-gray-400 font-medium">
                        No legend symbols defined
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Column 2: Issue Summary Card */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-5 flex flex-col">
          <div>
            <h3 className="text-sm font-black text-green-700 tracking-wider uppercase mb-4 border-b border-gray-50 pb-2">
              Issue Summary
            </h3>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[9px] font-black text-gray-400 uppercase tracking-wider sticky top-0 bg-white z-10">
                    <th className="py-2 pl-2 bg-white">Category</th>
                    <th className="py-2 px-2 text-center text-green-700 font-extrabold bg-white font-black">Total Issues</th>
                    <th className="py-2 px-2 text-center text-red-500 font-extrabold bg-white font-black">Critical</th>
                    <th className="py-2 px-2 text-center text-orange-500 font-extrabold bg-white font-black">Major</th>
                    <th className="py-2 px-2 text-center text-teal-600 font-extrabold bg-white font-black">Minor</th>
                    <th className="py-2 pr-2 text-center bg-white">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-[11px] font-bold text-gray-600">
                  {categorySummary.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-2 pl-2 font-extrabold text-gray-700 truncate max-w-[100px]">{row.name}</td>
                      <td className="py-2 px-2 text-center font-black text-gray-800">{row.total}</td>
                      <td className={`py-2 px-2 text-center ${row.critical > 0 ? 'text-red-500 font-black' : 'text-gray-400 font-medium'}`}>
                        {row.critical}
                      </td>
                      <td className={`py-2 px-2 text-center ${row.major > 0 ? 'text-orange-500 font-black' : 'text-gray-400 font-medium'}`}>
                        {row.major}
                      </td>
                      <td className={`py-2 px-2 text-center ${row.minor > 0 ? 'text-teal-600 font-black' : 'text-gray-400 font-medium'}`}>
                        {row.minor}
                      </td>
                      <td className="py-2 pr-2 text-center">
                        <button 
                          onClick={() => alert(`Showing detailed remarks logs for ${row.name}`)}
                          className="px-2 py-0.5 rounded border border-green-500 text-green-600 hover:bg-green-50 text-[9px] font-bold transition-all"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                  {categorySummary.length === 0 && (
                    <tr>
                      <td colSpan="6" className="py-8 text-center text-xs text-gray-400 font-medium">
                        No asset records found
                      </td>
                    </tr>
                  )}
                  {/* Totals Row */}
                  <tr className="bg-green-50/30 border-t-2 border-green-100 text-green-800 text-[11px] font-black sticky bottom-0 z-10 bg-white">
                    <td className="py-3 pl-2">TOTAL</td>
                    <td className="py-3 px-2 text-center">{counts?.total ?? 0}</td>
                    <td className="py-3 px-2 text-center text-red-600">{counts?.critical ?? 0}</td>
                    <td className="py-3 px-2 text-center text-orange-500">{counts?.major ?? 0}</td>
                    <td className="py-3 px-2 text-center text-teal-600">{counts?.minor ?? 0}</td>
                    <td className="py-3 pr-2 text-center text-gray-400">-</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Column 3: Notes Card */}
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-5 flex flex-col">
          <div className="z-10">
            <h3 className="text-sm font-black text-green-700 tracking-wider uppercase mb-4 border-b border-gray-50 pb-2">
              Notes
            </h3>
            <ul className="flex flex-col gap-4 w-full">
              <li className="flex gap-2.5 items-start text-xs font-semibold text-gray-600 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 shadow-sm">
                  1
                </span>
                <span>Chainage is in Km.</span>
              </li>
              <li className="flex gap-2.5 items-start text-xs font-semibold text-gray-600 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 shadow-sm">
                  2
                </span>
                <span>Each symbol represents recorded defect location.</span>
              </li>
              <li className="flex gap-2.5 items-start text-xs font-semibold text-gray-600 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 shadow-sm">
                  3
                </span>
                <span>Click on any symbol in the strip chart to view images and details.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* ==================== SECTION 2: BOTTOM KPI FOOTER BAR ==================== */}
      <div className="w-full bg-[#040906]/95 border border-green-500/25 shadow-[0_0_20px_rgba(34,197,94,0.08)] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 select-none shrink-0 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/20 to-transparent" />
        
        {/* KPI 1: Total Road Length */}
        <div className="flex items-center gap-3.5 px-4 py-1.5 flex-1 min-w-[150px] border-r border-green-500/10 last:border-0">
          <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/25 text-green-400 flex items-center justify-center">
            <MdTimeline className="text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-white leading-tight">
              {totalLength.toFixed(3)} Km
            </span>
            <span className="text-[9px] font-bold text-green-400/70 uppercase tracking-wider mt-0.5">
              Total Road Length
            </span>
          </div>
        </div>

        {/* KPI 2: Inspection Range */}
        <div className="flex items-center gap-3.5 px-4 py-1.5 flex-1 min-w-[170px] border-r border-green-500/10 last:border-0">
          <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/25 text-green-400 flex items-center justify-center">
            <MdSwapCalls className="text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-white leading-tight">
              0.000 - {totalLength.toFixed(3)} Km
            </span>
            <span className="text-[9px] font-bold text-green-400/70 uppercase tracking-wider mt-0.5">
              Inspection Range
            </span>
          </div>
        </div>

        {/* KPI 3: Total Issues */}
        <div className="flex items-center gap-3.5 px-4 py-1.5 flex-1 min-w-[120px] border-r border-green-500/10 last:border-0">
          <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/25 text-green-400 flex items-center justify-center">
            <MdAssignment className="text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-white leading-tight">
              {counts?.total ?? 0}
            </span>
            <span className="text-[9px] font-bold text-green-400/70 uppercase tracking-wider mt-0.5">
              Total Issues
            </span>
          </div>
        </div>

        {/* KPI 4: Critical Issues */}
        <div className="flex items-center gap-3.5 px-4 py-1.5 flex-1 min-w-[120px] border-r border-green-500/10 last:border-0">
          <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/25 text-red-500 flex items-center justify-center animate-pulse">
            <MdError className="text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-white leading-tight">
              {counts?.critical ?? 0}
            </span>
            <span className="text-[9px] font-bold text-red-400/80 uppercase tracking-wider mt-0.5">
              Critical Issues
            </span>
          </div>
        </div>

        {/* KPI 5: Major Issues */}
        <div className="flex items-center gap-3.5 px-4 py-1.5 flex-1 min-w-[120px] border-r border-green-500/10 last:border-0">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-400 flex items-center justify-center">
            <MdWarning className="text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-white leading-tight">
              {counts?.major ?? 0}
            </span>
            <span className="text-[9px] font-bold text-orange-400/80 uppercase tracking-wider mt-0.5">
              Major Issues
            </span>
          </div>
        </div>

        {/* KPI 6: Minor Issues */}
        <div className="flex items-center gap-3.5 px-4 py-1.5 flex-1 min-w-[120px] border-r border-green-500/10 last:border-0">
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-green-500/25 text-teal-400 flex items-center justify-center">
            <MdInfo className="text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-white leading-tight">
              {counts?.minor ?? 0}
            </span>
            <span className="text-[9px] font-bold text-teal-400/80 uppercase tracking-wider mt-0.5">
              Minor Issues
            </span>
          </div>
        </div>

        {/* KPI 7: Coverage */}
        <div className="flex items-center gap-3.5 px-4 py-1.5 flex-1 min-w-[120px] last:border-0">
          <div className="w-9 h-9 rounded-xl bg-green-500/15 border border-green-400/30 text-green-400 flex items-center justify-center">
            <MdVerified className="text-xl" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-white leading-tight">
              100%
            </span>
            <span className="text-[9px] font-bold text-green-400/80 uppercase tracking-wider mt-0.5">
              Coverage
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default StripChartFooter;
