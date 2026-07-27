import React from 'react';

const StripChartHeader = () => {
  return (
    <div className="w-full bg-gradient-to-r from-[#062014] via-[#09321e] to-[#0e442a] rounded-xl px-5 py-3.5 flex items-center justify-between text-white shadow-sm border border-[#0d3f27]">
      <span className="text-[10px] md:text-xs font-bold tracking-wider uppercase">
        Horizontal Chainage Strip Chart (0.000 Km to 187.000 Km)
      </span>
      <span className="text-[10px] md:text-xs font-bold tracking-wider uppercase opacity-90">
        Chainage Unit : KM
      </span>
    </div>
  );
};

export default StripChartHeader;
