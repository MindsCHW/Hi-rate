import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MdClose, MdLocationOn, MdAssignment, MdCheckCircle, MdWarning, MdError,
  MdChevronLeft, MdChevronRight 
} from 'react-icons/md';
import { categoryMaster, getAllMasterCategories } from '../data/categoryMaster';

// Marker Symbol Component to reuse across left column list and timeline markers
const MarkerSymbol = ({ type, color }) => {
  switch (type) {
    case 'red-circle':
      return <span className="w-3 h-3 rounded-full inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'orange-square':
      return <span className="w-3 h-3 inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'blue-diamond':
      return <span className="w-2.5 h-2.5 inline-block rotate-45 shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'green-triangle':
      return (
        <span 
          className="w-0 h-0 inline-block border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] shrink-0"
          style={{ borderBottomColor: color }}
        />
      );
    case 'purple-x':
      return <span className="font-black text-xs leading-none shrink-0" style={{ color }}>✕</span>;
    case 'blue-star':
      return <span className="text-xs leading-none shrink-0" style={{ color }}>★</span>;
    case 'brown-circle':
      return <span className="w-3 h-3 rounded-full inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
    case 'black-plus':
      return <span className="font-black text-xs leading-none shrink-0" style={{ color }}>✚</span>;
    default:
      return <span className="w-3 h-3 rounded-full inline-block shadow-sm shrink-0" style={{ backgroundColor: color }} />;
  }
};

// Defect Details Drawer Component
const DefectDrawer = ({ defect, onClose }) => {
  if (!defect) return null;

  const [isZoomed, setIsZoomed] = useState(false);

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high':
      case 'critical':
        return { text: 'text-red-600', bg: 'bg-red-50 border-red-200', icon: MdError };
      case 'medium':
      case 'major':
        return { text: 'text-orange-600', bg: 'bg-orange-50 border-orange-200', icon: MdWarning };
      default:
        return { text: 'text-teal-600', bg: 'bg-teal-50 border-teal-200', icon: MdCheckCircle };
    }
  };

  const severityStyle = getSeverityColor(defect.severity);
  const SeverityIcon = severityStyle.icon;

  return (
    <>
      {/* Drawer Overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/35 backdrop-blur-sm z-[2000]"
      />
      
      {/* Drawer Body */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
        className="fixed right-0 top-0 bottom-0 w-80 md:w-96 bg-white shadow-2xl z-[2001] flex flex-col p-6 border-l border-gray-100 select-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-green-50 rounded-xl text-green-600">
              <MdAssignment className="text-xl" />
            </span>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Defect Details</h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <MdClose className="text-xl" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1">
          {/* Defect Image Preview Card */}
          {defect.imageUrl && (
            <div className="w-full relative rounded-xl overflow-hidden shadow-sm border border-gray-200 group bg-slate-50 flex items-center justify-center h-44 shrink-0">
              <img 
                src={defect.imageUrl} 
                alt={defect.issueName}
                onClick={() => setIsZoomed(true)}
                className="w-full h-full object-cover cursor-zoom-in hover:scale-102 transition-transform duration-200"
              />
              <div className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-0.5 rounded text-[9px] font-bold pointer-events-none">
                Click to Zoom
              </div>
            </div>
          )}

          {/* Severity Banner */}
          <div className={`p-3 rounded-xl border ${severityStyle.bg} flex items-center gap-3 shrink-0`}>
            <SeverityIcon className={`text-xl ${severityStyle.text}`} />
            <div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${severityStyle.text}`}>
                {defect.severity} Severity
              </span>
            </div>
          </div>

          {/* Details list */}
          <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Asset Type</span>
              <span className="text-xs font-bold text-gray-700">{defect.assetType}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Defect Parameter</span>
              <span className="text-xs font-bold text-gray-700">{defect.defect}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Chainage Location</span>
              <span className="text-xs font-black text-green-700">KM {defect.chainage.toFixed(3)}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Inspection Date</span>
              <span className="text-xs font-bold text-gray-700">{defect.inspectionDate || "23-Aug-2023"}</span>
            </div>
          </div>

          <div className="flex flex-col gap-1 border-t border-gray-100 pt-4">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Remarks / Observation</span>
            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              {defect.remarks || `Observation record log registers ${defect.defect.toLowerCase()} on ${defect.assetType.toLowerCase()} at location KM ${defect.chainage.toFixed(3)}.`}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-100 pt-4 mt-4 flex gap-3 shrink-0">
          <button 
            onClick={onClose}
            className="flex-1 py-2 text-center text-xs font-bold text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Close Panel
          </button>
          <button 
            onClick={() => {
              alert(`Task Assigned successfully for defect: ${defect.issueName}`);
              onClose();
            }}
            className="flex-1 py-2 text-center text-xs font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 shadow-sm shadow-green-600/10 transition-colors"
          >
            Assign Maintenance
          </button>
        </div>
      </motion.div>

      {/* Image Zoom Modal Overlay */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[3000] flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={defect.imageUrl} 
              alt={defect.issueName}
              className="max-w-full max-h-full rounded-lg shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const HorizontalChainageChart = ({ selectedCategory = 'All Categories', totalLength = 187, defects = [] }) => {
  const [selectedDefect, setSelectedDefect] = useState(null);
  
  // Navigation scrolling & focus range states
  const scrollContainerRef = useRef(null);
  const [selectedRange, setSelectedRange] = useState({ label: 'Full Road', start: 0, end: totalLength });

  // Resolve which asset rows to render based on the selected master category filter
  const visibleRows = useMemo(() => {
    if (selectedCategory === 'All Categories') {
      return getAllMasterCategories().assets;
    }
    return categoryMaster[selectedCategory]?.assets || [];
  }, [selectedCategory]);

  // Generate dynamic tick markers for ruler (every 10 Km + exact end tick)
  const ticks = useMemo(() => {
    const arr = [];
    const maxVal = Math.floor(totalLength / 10) * 10;
    for (let i = 0; i <= maxVal; i += 10) {
      arr.push(i);
    }
    if (arr[arr.length - 1] !== totalLength) {
      arr.push(totalLength);
    }
    return arr;
  }, [totalLength]);

  // Generate dynamic 25 KM focus ranges based on total length
  const ranges = useMemo(() => {
    const arr = [];
    let start = 0;
    while (start < totalLength) {
      const end = Math.min(start + 25, totalLength);
      arr.push({
        label: `${start}-${end.toFixed(0)} KM`,
        start,
        end
      });
      start += 25;
    }
    arr.push({ label: 'Full Road', start: 0, end: totalLength });
    return arr;
  }, [totalLength]);

  // Reset focus range when total road length changes (e.g. dynamic project change)
  useEffect(() => {
    setSelectedRange({ label: 'Full Road', start: 0, end: totalLength });
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'instant' });
    }
  }, [totalLength]);

  // Handle range selector click focusing (smoothly scroll viewport)
  const handleRangeSelect = (range) => {
    setSelectedRange(range);
    const container = scrollContainerRef.current;
    if (container) {
      const scrollableWidth = container.scrollWidth - 220; // width excluding sticky left column
      const targetScrollLeft = (range.start / totalLength) * scrollableWidth;
      container.scrollTo({
        left: targetScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  // Scroll left helper arrow: shift active focus range
  const handleScrollLeft = () => {
    const currentIdx = ranges.findIndex(r => r.label === selectedRange.label);
    if (selectedRange.label === 'Full Road') {
      if (ranges.length > 1) {
        handleRangeSelect(ranges[ranges.length - 2]); // Go to last segment
      }
    } else if (currentIdx > 0) {
      handleRangeSelect(ranges[currentIdx - 1]);
    }
  };

  // Scroll right helper arrow: shift active focus range
  const handleScrollRight = () => {
    const currentIdx = ranges.findIndex(r => r.label === selectedRange.label);
    if (selectedRange.label === 'Full Road') {
      if (ranges.length > 1) {
        handleRangeSelect(ranges[0]); // Go to first segment
      }
    } else if (currentIdx !== -1 && currentIdx < ranges.length - 2) {
      handleRangeSelect(ranges[currentIdx + 1]);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden select-none flex flex-col mt-4 relative">
      
      {/* 1. Header bar */}
      <div className="w-full bg-gradient-to-r from-[#062014] via-[#09321e] to-[#0e442a] rounded-t-2xl px-5 py-3.5 flex items-center justify-between text-white border-b border-[#0d3f27] shrink-0">
        <span className="text-xs font-bold tracking-wider uppercase">
          Horizontal Chainage Strip Chart (0.000 Km to {totalLength.toFixed(3)} Km)
        </span>
        <span className="text-xs font-bold tracking-wider uppercase opacity-90">
          Chainage Unit : KM
        </span>
      </div>

      {/* Range Selector Bar */}
      <div className="w-full bg-slate-50 border-b border-gray-150 px-5 py-2.5 flex items-center justify-between gap-4 shrink-0 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-gray-400/80 uppercase tracking-wider">KM Focus Range:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {ranges.map((r, idx) => (
              <button
                key={idx}
                onClick={() => handleRangeSelect(r)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  selectedRange.label === r.label
                    ? 'bg-green-600 text-white shadow-sm shadow-green-600/15'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-slate-50'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Scroll Nav Arrows */}
      <button 
        onClick={handleScrollLeft}
        className="absolute left-[232px] top-[55%] -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-900 border border-slate-700 text-white flex items-center justify-center shadow-lg transition-all z-30"
      >
        <MdChevronLeft className="text-xl" />
      </button>

      <button 
        onClick={handleScrollRight}
        className="absolute right-3 top-[55%] -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-900 border border-slate-700 text-white flex items-center justify-center shadow-lg transition-all z-30"
      >
        <MdChevronRight className="text-xl" />
      </button>

      {/* 2. Main chart scroll container */}
      <div 
        ref={scrollContainerRef}
        className="w-full overflow-x-auto custom-scrollbar flex scroll-smooth relative"
      >
        
        {/* Left Column: Fixed Category Panel */}
        <div className="w-[220px] shrink-0 bg-white border-r border-gray-150 flex flex-col z-20 sticky left-0 shadow-[4px_0_12px_rgba(0,0,0,0.015)]">
          {/* Header Corner Cell */}
          <div className="h-[75px] border-b border-gray-150 flex items-end p-4 pb-2 bg-gray-50/50">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Category</span>
          </div>
          {/* Categories Rows */}
          <div className="flex flex-col flex-1 divide-y divide-gray-100">
            {visibleRows.map((row) => (
              <div 
                key={row.name} 
                className="h-[72px] flex items-center gap-3.5 px-4 bg-white hover:bg-slate-50/50 transition-colors"
              >
                <div className="w-6 h-6 rounded-lg bg-gray-50 flex items-center justify-center shadow-inner">
                  <MarkerSymbol type={row.symbol} color={row.color} />
                </div>
                <span className="text-xs font-bold text-gray-600 truncate">{row.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Dynamic SVG Timeline Chart Grid */}
        <div className="flex-1 min-w-[1200px] flex flex-col relative bg-white select-none">
          
          {/* Top Ruler & Timeline Road Bar */}
          <div className="h-[75px] border-b border-gray-150 bg-white relative flex flex-col justify-between px-6 pt-3 pb-2.5">
            {/* Ruler Ticks */}
            <div className="relative w-full flex justify-between">
              {ticks.map((tick) => (
                <div 
                  key={tick} 
                  className="flex flex-col items-center absolute -translate-x-1/2"
                  style={{ left: `${(tick / totalLength) * 100}%` }}
                >
                  <span className="text-[10px] font-black text-gray-400">
                    {tick % 1 === 0 ? tick : tick.toFixed(1)}
                  </span>
                  <div className="w-0.5 h-1.5 bg-gray-300 mt-1" />
                </div>
              ))}
            </div>

            {/* Road Timeline Bar */}
            <div className="relative w-full h-[22px] bg-[#334155] border-y-[1.5px] border-slate-400 rounded flex items-center shadow-inner overflow-hidden mt-1.5">
              {/* Dashed Center Marker Lane Line */}
              <div className="absolute left-0 right-0 h-px border-t-[1.5px] border-dashed border-yellow-400/90" />
              {/* Start pin */}
              <div className="absolute left-0 -translate-x-1/2 flex items-center justify-center z-10 text-green-500 drop-shadow">
                <MdLocationOn className="text-xl" />
              </div>
              {/* End pin */}
              <div className="absolute right-0 translate-x-1/2 flex items-center justify-center z-10 text-green-500 drop-shadow">
                <MdLocationOn className="text-xl" />
              </div>
            </div>
          </div>

          {/* Grid Rows Section */}
          <div className="flex flex-col divide-y divide-gray-100 relative flex-1">
            
            {/* Render Background Vertical Grid Lines */}
            <div className="absolute inset-0 px-6 pointer-events-none z-0">
              {ticks.map((tick) => (
                <div 
                  key={tick} 
                  className="w-px h-full border-l border-dashed border-gray-200/95 absolute -translate-x-1/2"
                  style={{ left: `${(tick / totalLength) * 100}%` }}
                />
              ))}
            </div>

            {/* Render Category Rows */}
            {visibleRows.map((row) => {
              // Find matching defects belonging to this active asset row name
              const rowDefects = defects.filter(d => d.assetType === row.name);

              return (
                <div 
                  key={row.name} 
                  className="h-[72px] relative px-6 z-10 hover:bg-slate-50/20 transition-colors flex items-center"
                >
                  {/* Row Center Axis Line */}
                  <div className="absolute left-6 right-6 border-b border-dotted border-gray-200/80 pointer-events-none" />

                  {/* Absolute Position Markers Container */}
                  <div className="relative w-full h-full">
                    {rowDefects.map((defect, idx) => (
                      <div 
                        key={idx}
                        className="absolute top-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-125 z-10 flex flex-col items-center group"
                        style={{ left: `${(defect.chainage / totalLength) * 100}%`, transform: 'translate(-50%, -50%)' }}
                        onClick={() => setSelectedDefect(defect)}
                      >
                        {/* Interactive Symbol */}
                        <div className="w-5 h-5 rounded-lg hover:bg-slate-50 flex items-center justify-center transition-colors">
                          <MarkerSymbol type={row.symbol} color={row.color} />
                        </div>
                        {/* Value label */}
                        <span className="text-[10px] font-black mt-1 leading-none drop-shadow-sm select-none" style={{ color: row.color }}>
                          {defect.chainage.toFixed(1)}
                        </span>

                        {/* Custom hover tooltip */}
                        <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col bg-slate-900/95 backdrop-blur-sm text-white text-[10px] p-2.5 rounded-lg shadow-xl border border-slate-700 w-44 z-50 pointer-events-none transition-all duration-200">
                          <div className="font-black text-green-400 border-b border-slate-800 pb-1 mb-1 uppercase tracking-wider">
                            {defect.assetType}
                          </div>
                          <div className="flex flex-col gap-0.5 font-semibold text-slate-300">
                            <div><span className="text-slate-500 font-bold">Chainage:</span> {defect.chainage} Km</div>
                            <div><span className="text-slate-500 font-bold">Issue Name:</span> {defect.issueName}</div>
                            <div><span className="text-slate-500 font-bold">Parameter:</span> {defect.defect}</div>
                            <div><span className="text-slate-500 font-bold">Severity:</span> <span className={defect.severity.toLowerCase() === 'high' ? 'text-red-400' : defect.severity.toLowerCase() === 'medium' ? 'text-orange-400' : 'text-teal-400'}>{defect.severity}</span></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Side Details Drawer */}
      <AnimatePresence>
        {selectedDefect && (
          <DefectDrawer 
            defect={selectedDefect} 
            onClose={() => setSelectedDefect(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default HorizontalChainageChart;
