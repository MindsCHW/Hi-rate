import React from 'react';
import { motion } from 'framer-motion';

const DprDetailsPanel = ({ detail, onClose }) => {
  if (!detail) return null;

  return (
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="w-full flex flex-col gap-3 mt-6 overflow-hidden text-left"
    >
      {/* Title */}
      <div className="flex items-center justify-between pb-1">
        <h3 className="text-sm font-bold text-slate-700">
          DPR On Chainage: {detail.chainageFrom || detail.selectedChainage}
        </h3>
        <button 
          onClick={onClose}
          className="text-[10px] font-black uppercase text-gray-400 hover:text-gray-600 transition-colors"
        >
          Close
        </button>
      </div>

      {/* Massive Single Horizontal Scroll Table matching reference exactly */}
      <div className="overflow-x-auto overflow-y-auto max-h-[400px] border border-gray-200 bg-white custom-scrollbar rounded-md">
        <table className="w-max min-w-full text-center text-xs whitespace-nowrap border-collapse">
          <thead className="bg-white text-[10px] font-bold text-gray-500 uppercase sticky top-0 z-10 shadow-sm">
            {/* Top Level Headers (Grouping) */}
            <tr>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[100px] bg-white sticky top-0" rowSpan={2}>DPR ID</th>
              
              <th className="px-4 py-2 border border-gray-200 text-center bg-white sticky top-0" colSpan={2}>WORK DETAILS</th>
              
              <th className="px-4 py-2 border border-gray-200 text-center bg-white sticky top-0" colSpan={2}>CHAINAGE</th>
              
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[150px] bg-white sticky top-0" rowSpan={2}>ACTIVITY LOCATION</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[260px] bg-white sticky top-0" rowSpan={2}>TRAFFIC MANAGEMENT ARRANGEMENT</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[180px] bg-white sticky top-0" rowSpan={2}>SAFETY CHECKLIST TYPE</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[120px] bg-white sticky top-0" rowSpan={2}>STATUS</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[150px] bg-white sticky top-0" rowSpan={2}>REPORTER NAME</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[150px] bg-white sticky top-0" rowSpan={2}>REPORTING MANAGER</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[100px] bg-white sticky top-0" rowSpan={2}>DIRECTION</th>
              
              <th className="px-4 py-2 border border-gray-200 text-center bg-white sticky top-0" colSpan={2}>TIME OF ACTIVITY</th>
              <th className="px-4 py-2 border border-gray-200 text-center bg-white sticky top-0" colSpan={2}>UNSKILLED WORKERS</th>
              
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[180px] bg-white sticky top-0" rowSpan={2}>HIGH SKILLED WORKERS</th>
              
              <th className="px-4 py-2 border border-gray-200 text-center bg-white sticky top-0" colSpan={5}>SKILLED WORKERS</th>
              
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[120px] bg-white sticky top-0" rowSpan={2}>SUPERVISOR</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[140px] bg-white sticky top-0" rowSpan={2}>PROCESS RATING</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[140px] bg-white sticky top-0" rowSpan={2}>QUALITY RATING</th>
              <th className="px-4 py-3 border border-gray-200 align-middle text-center min-w-[140px] bg-white sticky top-0" rowSpan={2}>SAFETY RATING</th>
            </tr>
            {/* Sub Level Headers */}
            <tr className="bg-white">
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[150px] bg-white sticky top-[38px]">WORK CATEGORY</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[150px] bg-white sticky top-[38px]">WORK TYPE</th>

              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[80px] bg-white sticky top-[38px]">FROM</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[80px] bg-white sticky top-[38px]">TO</th>

              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[80px] bg-white sticky top-[38px]">FROM</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[80px] bg-white sticky top-[38px]">TO</th>
              
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[80px] bg-white sticky top-[38px]">MALE</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[80px] bg-white sticky top-[38px]">FEMALE</th>
              
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[90px] bg-white sticky top-[38px]">MASON</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[90px] bg-white sticky top-[38px]">PLUMBER</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[100px] bg-white sticky top-[38px]">ELECTRICIAN</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[90px] bg-white sticky top-[38px]">PAINTER</th>
              <th className="px-3 py-2 border border-gray-200 text-center text-[9px] min-w-[90px] bg-white sticky top-[38px]">OTHERS</th>
            </tr>
          </thead>
          <tbody className="bg-[#f2f6f9] text-gray-500 font-medium">
            <tr>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-gray-600 text-center">{detail.dprId}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.workCategory}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.workType}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.chainageFrom}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.chainageTo}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.activityLocation || 'ROW'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.trafficManagement || 'Not Applicable'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.safetyChecklist || 'Basic'}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-green-500 text-white uppercase shadow-sm">
                  {detail.status || 'APPROVED'}
                </span>
              </td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.reporterName || '-'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.reportingManager || '-'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.direction || '-'}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.timeFrom || '-'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.timeTo || '-'}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">12</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">4</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.highSkilledWorkers || '-'}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.mason || '-'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.plumber || '-'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.electrician || '-'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.painter || '-'}</td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.others || '-'}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">{detail.supervisor || '-'}</td>
              
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">
                {detail.processRating ? `${detail.processRating.toFixed(1)} / 5.0` : '-'}
              </td>
              <td className="px-4 py-5 border-b border-r border-gray-200 text-center">
                {detail.qualityRating ? `${detail.qualityRating.toFixed(1)} / 5.0` : '-'}
              </td>
              <td className="px-4 py-5 border-b border-gray-200 text-center">
                {detail.safetyRating ? `${detail.safetyRating.toFixed(1)} / 5.0` : '-'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default DprDetailsPanel;
