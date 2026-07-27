import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import DprDetailsPanel from '../components/DprDetailsPanel';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  MdAssignmentTurnedIn, MdPictureAsPdf, MdOutlineGridOn, 
  MdSearch, MdClose, MdChevronLeft, MdChevronRight
} from 'react-icons/md';

// Define the simulated DPR activities data matching the screenshot reference structure
const dprActivitiesData = {
  'TREE PRUNING': [
    {
      title: 'PRUNING - MEDIAN',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '19.7KMS',
      achievedMtrs: 19700,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        0: [8, 9, 10], 
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        10: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        13: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        14: [1, 2, 3, 4, 5],
        17: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    },
    {
      title: 'SHOULDER PRUNING - LHS',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '0KMS',
      achievedMtrs: 0,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {}
    },
    {
      title: 'SHOULDER PRUNING - RHS',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '16.9KMS',
      achievedMtrs: 16900,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        10: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        13: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        14: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        15: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        16: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        17: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        18: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    },
    {
      title: 'GRASS CUTTING - MEDIAN',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '19.7KMS',
      achievedMtrs: 19700,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        0: [8, 9, 10],
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        10: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        13: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        14: [1, 2, 3, 4, 5],
        17: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    }
  ],
  'ROW CLEANING': [
    {
      title: 'ROW CLEANING - LHS',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '23.4KMS',
      achievedMtrs: 23400,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        0: [8, 9, 10],
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        10: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        13: [1, 2, 3, 4, 5],
        15: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        16: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        17: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        18: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    },
    {
      title: 'ROW CLEANING - RHS',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '40.9KMS',
      achievedMtrs: 40900,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        0: [8, 9, 10],
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        10: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        13: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        14: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        15: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        16: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        17: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        18: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    }
  ],
  'WATERING': [
    {
      title: 'PLANT WATERING - MEDIAN',
      totalTarget: '20KMS',
      tillDateTarget: '10KMS',
      achieved: '12.5KMS',
      achievedMtrs: 12500,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        0: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    },
    {
      title: 'AVENUE PLANT WATERING - LHS',
      totalTarget: '10KMS',
      tillDateTarget: '5KMS',
      achieved: '4.8KMS',
      achievedMtrs: 4800,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    },
    {
      title: 'AVENUE PLANT WATERING - RHS',
      totalTarget: '10KMS',
      tillDateTarget: '5KMS',
      achieved: '7.2KMS',
      achievedMtrs: 7200,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    }
  ],
  'MAIN CARRIAGEWAY': [
    {
      title: 'MAIN CARRIAGEWAY - LHS',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '51.9KMS',
      achievedMtrs: 51900,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        0: [8, 9, 10],
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        10: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    },
    {
      title: 'MAIN CARRIAGEWAY - RHS',
      totalTarget: '0KMS',
      tillDateTarget: '0KMS',
      achieved: '80.4KMS',
      achievedMtrs: 80400,
      completedMtrsColumn: 'COMPLETED LENGTH (MTRS)',
      grid: {
        0: [8, 9, 10],
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        2: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        3: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        4: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        8: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        9: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        10: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      }
    }
  ]
};

// Chainage segments list
const chainageRows = [
  { from: 534, to: 535 },
  { from: 535, to: 536 },
  { from: 536, to: 537 },
  { from: 537, to: 538 },
  { from: 538, to: 539 },
  { from: 539, to: 540 },
  { from: 540, to: 541 },
  { from: 541, to: 542 },
  { from: 542, to: 543 },
  { from: 543, to: 544 },
  { from: 544, to: 545 },
  { from: 545, to: 546 },
  { from: 546, to: 547 },
  { from: 547, to: 548 },
  { from: 548, to: 549 },
  { from: 549, to: 550 },
  { from: 550, to: 551 },
  { from: 551, to: 552 },
  { from: 552, to: 553 }
];

const DprDrawer = ({ dpr, onClose }) => {
  if (!dpr) return null;

  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  const images = dpr.images || [
    'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80'
  ];

  const handleNextImg = (e) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrevImg = (e) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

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
        className="fixed right-0 top-0 bottom-0 w-80 md:w-96 bg-white shadow-2xl z-[2001] flex flex-col p-6 border-l border-gray-100 select-none text-left"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-50 rounded-xl text-blue-600">
              <MdAssignmentTurnedIn className="text-xl" />
            </span>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">DPR Issue Details</h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <MdClose className="text-xl" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-5 overflow-y-auto pr-1">
          
          {/* Issue Images Section */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Issue Images</span>
            <div className="w-full relative rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-slate-50 flex items-center justify-center h-48 shrink-0 group">
              <img 
                src={images[currentImgIdx]} 
                alt={`DPR Issue ${currentImgIdx + 1}`}
                className="w-full h-full object-cover"
              />
              {/* Left Nav Button */}
              <button 
                onClick={handlePrevImg}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
              >
                <MdChevronLeft className="text-lg" />
              </button>
              {/* Right Nav Button */}
              <button 
                onClick={handleNextImg}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
              >
                <MdChevronRight className="text-lg" />
              </button>
              {/* Indicator */}
              <div className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-0.5 rounded text-[9px] font-bold">
                {currentImgIdx + 1} / {images.length}
              </div>
            </div>
          </div>

          {/* Details list */}
          <div className="flex flex-col gap-4 border-t border-gray-100 pt-4">
            
            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Chainage</span>
              <span className="text-xs font-black text-green-700">KM {dpr.chainageFrom} to KM {dpr.chainageTo}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Asset Type</span>
                <span className="text-xs font-bold text-gray-700">{dpr.workType}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Issue Parameter</span>
                <span className="text-xs font-bold text-gray-700">{dpr.workCategory}</span>
              </div>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Severity</span>
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-green-50 text-green-600 border border-green-200 shadow-sm">
                  {dpr.severity} Severity
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1 border-t border-gray-100 pt-4">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Remarks</span>
              <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                {dpr.remarks}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-4 mt-4 flex gap-3 shrink-0">
          <button 
            onClick={onClose}
            className="flex-1 py-2 text-center text-xs font-bold text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Close Drawer
          </button>
        </div>
      </motion.div>
    </>
  );
};

const DPRStripChart = () => {
  const [searchParams] = useSearchParams();
  const activeProject = searchParams.get('project') || 'APEL';

  // Filters State
  const [selectedMonth, setSelectedMonth] = useState('Jul');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [chainageFrom, setChainageFrom] = useState('');
  const [chainageTo, setChainageTo] = useState('');

  // Active Submenu tab
  const [activeTab, setActiveTab] = useState('TREE PRUNING');

  const [selectedDprDetail, setSelectedDprDetail] = useState(null);
  const [selectedDprDrawer, setSelectedDprDrawer] = useState(null);
  const [selectedCellId, setSelectedCellId] = useState(null);
  const [clickTimeout, setClickTimeout] = useState(null);

  const activeActivities = useMemo(() => {
    return dprActivitiesData[activeTab] || [];
  }, [activeTab]);

  const generateDetailObj = (activity, row, cellIdx) => {
    const exactFrom = row.from + (cellIdx - 1) / 10;
    const exactTo = row.from + cellIdx / 10;
    const selectedChainage = `${exactFrom.toFixed(3)} Km to ${exactTo.toFixed(3)} Km`;
    const dprId = `DPR-${activeProject}-${row.from}-${cellIdx}-${activeTab.replace(/\s+/g, '')}`;

    return {
      dprId,
      workCategory: activeTab,
      workType: activity.title,
      chainageFrom: exactFrom.toFixed(3),
      chainageTo: exactTo.toFixed(3),
      selectedChainage,
      activityLocation: `KM ${exactFrom.toFixed(3)} - ${activity.title.replace(' - ', ' ').toLowerCase()}`,
      trafficManagement: 'Signage & Traffic Cones Deployed',
      safetyChecklist: 'Standard PPE & Tool Box Talk Complete',
      status: 'Approved',
      severity: 'Medium',
      reporterName: 'Sanjay Kumar (Site Engineer)',
      reportingManager: 'Ramesh Chander (Project Manager)',
      direction: 'LHS + Median',
      timeFrom: '09:00 AM',
      timeTo: '05:30 PM',
      unskilledWorkers: '12 Male / 4 Female',
      highSkilledWorkers: '2 Operators',
      mason: '1 Mason',
      plumber: '0 Plumber',
      electrician: '1 Electrician',
      painter: '0 Painter',
      others: '3 Helpers',
      supervisor: '1 Supervisor',
      processRating: 4.5,
      qualityRating: 5.0,
      safetyRating: 4.0,
      remarks: `Site maintenance successfully verified completed ${activity.title.toLowerCase()} on ${exactFrom.toFixed(3)} Km chainage sector.`
    };
  };

  const handleCellSingleClick = (activity, row, cellIdx) => {
    const cellId = `${activity.title}-${row.from}-${cellIdx}`;
    setSelectedCellId(cellId);
    setSelectedDprDrawer(generateDetailObj(activity, row, cellIdx));
  };

  const handleCellDoubleClick = (activity, row, cellIdx) => {
    const cellId = `${activity.title}-${row.from}-${cellIdx}`;
    setSelectedCellId(cellId);
    setSelectedDprDetail(generateDetailObj(activity, row, cellIdx));
    setSelectedDprDrawer(null); // Close drawer if open
  };

  const handleCellClick = (activity, row, cellIdx) => {
    const achievedSegs = activity.grid[row.index] || [];
    if (!achievedSegs.includes(cellIdx)) return; // Only open for completed cells

    if (clickTimeout) {
      clearTimeout(clickTimeout);
      setClickTimeout(null);
      handleCellDoubleClick(activity, row, cellIdx);
    } else {
      const timeout = setTimeout(() => {
        handleCellSingleClick(activity, row, cellIdx);
        setClickTimeout(null);
      }, 250);
      setClickTimeout(timeout);
    }
  };

  const handleCloseDetail = () => {
    setSelectedDprDetail(null);
    setSelectedDprDrawer(null);
    setSelectedCellId(null);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-150 select-none">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 p-4 lg:p-6 overflow-y-auto flex flex-col gap-6 custom-scrollbar bg-slate-50/50">
          
          {/* Main Container Wrapper - Premium white glass card */}
          <div className="w-full bg-white border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] rounded-2xl p-5 flex flex-col gap-5">
            
            {/* Header: Title and Export buttons */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-[0_2px_10px_rgba(37,99,235,0.25)]">
                  <MdAssignmentTurnedIn className="text-xl" />
                </div>
                <h2 className="text-lg font-black text-slate-800 tracking-wide">
                  DPR Strip Chart
                </h2>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => alert('Exporting DPR Chart to PDF...')}
                  className="w-10 h-10 border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-500 hover:text-blue-600 rounded-xl flex items-center justify-center shadow-sm transition-all"
                  title="Export PDF"
                >
                  <MdPictureAsPdf className="text-xl" />
                </button>
                <button 
                  onClick={() => alert('Exporting DPR Report to Excel...')}
                  className="w-10 h-10 border border-gray-200 hover:border-green-600 hover:bg-green-50 text-gray-500 hover:text-green-600 rounded-xl flex items-center justify-center shadow-sm transition-all"
                  title="Export Excel"
                >
                  <MdOutlineGridOn className="text-xl" />
                </button>
              </div>
            </div>

            {/* Filter Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 items-end gap-4 bg-slate-50/80 border border-gray-100 rounded-xl p-4">
              {/* Select Month */}
              <div className="flex flex-col gap-1.5 w-full">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-1">Select Month</span>
                <select 
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="h-10 px-3 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 focus:outline-none focus:border-green-500 cursor-pointer"
                >
                  <option value="Jan">Jan</option>
                  <option value="Feb">Feb</option>
                  <option value="Mar">Mar</option>
                  <option value="Apr">Apr</option>
                  <option value="May">May</option>
                  <option value="Jun">Jun</option>
                  <option value="Jul">Jul</option>
                  <option value="Aug">Aug</option>
                  <option value="Sep">Sep</option>
                  <option value="Oct">Oct</option>
                  <option value="Nov">Nov</option>
                  <option value="Dec">Dec</option>
                </select>
              </div>

              {/* Select Year */}
              <div className="flex flex-col gap-1.5 w-full">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-1">Select Year</span>
                <select 
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="h-10 px-3 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 focus:outline-none focus:border-green-500 cursor-pointer"
                >
                  <option value="2023">2023</option>
                  <option value="2024">2024</option>
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                </select>
              </div>

              {/* Chainage From */}
              <div className="flex flex-col gap-1.5 w-full">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-1">Chainage From</span>
                <input 
                  type="text" 
                  value={chainageFrom}
                  onChange={(e) => setChainageFrom(e.target.value)}
                  placeholder="Chainage From"
                  className="h-10 px-3 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              {/* Chainage To */}
              <div className="flex flex-col gap-1.5 w-full">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider pl-1">Chainage To</span>
                <input 
                  type="text" 
                  value={chainageTo}
                  onChange={(e) => setChainageTo(e.target.value)}
                  placeholder="Chainage To"
                  className="h-10 px-3 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 focus:outline-none focus:border-green-500"
                />
              </div>

              {/* Search Button */}
              <button 
                onClick={() => alert(`Searching month ${selectedMonth} ${selectedYear} for range: ${chainageFrom || 0} to ${chainageTo || 'end'}`)}
                className="h-10 flex items-center justify-center gap-1.5 border border-green-500 text-green-600 hover:bg-green-50 rounded-lg font-bold text-xs transition-all w-full"
              >
                <MdSearch className="text-base" />
                Search
              </button>
            </div>

            {/* Submenu Tabs */}
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-2 overflow-x-auto select-none">
              {Object.keys(dprActivitiesData).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    handleCloseDetail(); // Reset state on tab change
                  }}
                  className={`px-4 py-2 rounded-lg text-[10px] md:text-xs font-black uppercase tracking-wider transition-all ${
                    activeTab === tab 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25' 
                      : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50/50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* DPR Strip Chart Grid Container */}
            <div className="w-full border border-gray-200 rounded-xl overflow-hidden flex flex-col mt-4">
              
              {/* Scroll wrapper */}
              <div className="overflow-x-auto custom-scrollbar flex">
                
                {/* Fixed Left Header Columns */}
                <div className="w-[150px] shrink-0 bg-white border-r border-gray-200 z-10 sticky left-0 flex flex-col shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                  {/* Empty block matching summary height */}
                  <div className="h-[48px] bg-gray-100 border-b border-gray-200"></div>
                  {/* CHAINAGE header matching title height */}
                  <div className="h-[48px] bg-gray-50 border-b border-gray-200 flex items-center justify-center text-[11px] font-black text-gray-500 uppercase tracking-wider">
                    CHAINAGE
                  </div>
                  {/* FROM/TO matching 100-1000 sub header height */}
                  <div className="h-10 bg-gray-50 border-b border-gray-200 flex w-full text-[10px] font-black text-gray-500 uppercase divide-x divide-gray-200">
                    <div className="flex-1 flex items-center justify-center">FROM</div>
                    <div className="flex-1 flex items-center justify-center">TO</div>
                  </div>
                  
                  {/* Rows */}
                  <div className="flex flex-col bg-white flex-1 border-b border-gray-200">
                    {chainageRows.map((row, idx) => (
                      <div key={idx} className="h-[32px] flex w-full text-[11px] font-medium text-gray-600 divide-x divide-gray-200 border-b border-gray-200 bg-slate-50/30">
                        <div className="flex-1 flex items-center justify-center">{row.from}</div>
                        <div className="flex-1 flex items-center justify-center">{row.to}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Scrollable Timeline Grid */}
                <div className="flex-1 flex bg-white divide-x divide-gray-200">
                  {activeActivities.map((act, actIdx) => (
                    <div key={actIdx} className="min-w-[450px] flex-1 flex flex-col shrink-0">
                      
                      {/* Top target details */}
                      <div className="h-[48px] bg-gray-50 border-b border-gray-200 flex text-[9px] font-bold text-gray-600 leading-tight">
                        <div className="flex-1 flex flex-col justify-between py-1 px-3">
                          <div>TOTAL TARGET</div>
                          <div>TILL DATE TARGET</div>
                          <div>ACHIEVED</div>
                        </div>
                        <div className="w-[100px] flex flex-col justify-between py-1 px-3 text-right text-gray-800 font-black">
                          <div>{act.totalTarget}</div>
                          <div>{act.tillDateTarget}</div>
                          <div>{act.achieved}</div>
                        </div>
                        <div className="w-[60px] bg-gray-200 border-l border-gray-300 flex flex-col justify-between py-1 px-2 text-center text-gray-600 font-black">
                          <div>0 %</div>
                          <div>0 %</div>
                          <div>0 %</div>
                        </div>
                      </div>

                      {/* Header Segment Label Row */}
                      <div className="h-[48px] border-b border-gray-200 flex">
                        <div className="flex-1 flex items-center justify-center bg-slate-50/30">
                          <span className="text-[10px] font-black text-slate-700 uppercase tracking-wider">{act.title}</span>
                        </div>
                        <div className="w-[100px] bg-green-600 border-l border-gray-200 text-white flex items-center justify-center text-[12px] font-black shadow-inner shrink-0">
                          {act.achievedMtrs}
                        </div>
                      </div>

                      {/* Tick Sub Headers and completed title */}
                      <div className="h-10 bg-slate-50/50 border-b border-gray-200 flex text-[9px] font-black text-gray-500">
                        {[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000].map((t) => (
                          <div key={t} className="flex-1 flex items-center justify-center border-r border-gray-200">
                            {t}
                          </div>
                        ))}
                        <div className="w-[100px] flex items-center justify-center text-center px-1 text-[8px] font-bold bg-gray-200 leading-tight">
                          COMPLETED<br/>LENGTH<br/>(MTRS)
                        </div>
                      </div>

                      {/* Activity Block Achievement Cells */}
                      <div className="flex flex-col bg-white">
                        {chainageRows.map((row, rowIdx) => {
                          const achievedSegs = act.grid[rowIdx] || [];
                          const isCompleteRow = achievedSegs.length === 10;
                          const mtrsLength = isCompleteRow ? 1000 : achievedSegs.length > 0 ? achievedSegs.length * 100 : '';

                          return (
                            <div key={rowIdx} className="h-[32px] flex items-stretch text-[10px] font-bold border-b border-gray-200">
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((cellIdx) => {
                                const isAchieved = achievedSegs.includes(cellIdx);
                                const cellId = `${act.title}-${row.from}-${cellIdx}`;
                                const isSelected = selectedCellId === cellId;
                                
                                // Tab specific dynamic cell values matching screenshots
                                let displayNum = 1;
                                if (activeTab === 'ROW CLEANING') {
                                  displayNum = (rowIdx + cellIdx) % 3 === 0 ? 2 : 1; // Generates mostly 1s and 2s like screenshot
                                } else if (activeTab === 'MAIN CARRIAGEWAY') {
                                  displayNum = (rowIdx + cellIdx) % 3 + 2; // Generates 2,3,4 like screenshot
                                }

                                return (
                                  <div 
                                    key={cellIdx} 
                                    onClick={() => isAchieved && handleCellClick(act, { ...row, index: rowIdx }, cellIdx)}
                                    className={`flex-1 border-r border-gray-200 flex items-center justify-center transition-all ${
                                      isAchieved 
                                        ? isSelected 
                                          ? 'bg-[#15803d] text-yellow-300 ring-2 ring-yellow-400 ring-inset font-extrabold cursor-pointer z-30 scale-[1.02] shadow-md'
                                          : 'bg-[#16a34a] text-white shadow-inner font-extrabold cursor-pointer hover:bg-[#15803d]' 
                                        : 'bg-white'
                                    }`}
                                  >
                                    {isAchieved ? displayNum : ''}
                                  </div>
                                );
                              })}
                              
                              {/* Completed Mtrs indicator column */}
                              <div className="w-[100px] flex items-center justify-center text-[10px] font-medium text-gray-500 bg-white">
                                {mtrsLength}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  ))}

                  {/* Empty state fallback */}
                  {activeActivities.length === 0 && (
                    <div className="py-24 text-center text-xs text-gray-400 font-medium w-full">
                      No maintenance activities tracked for this section.
                    </div>
                  )}

                </div>

              </div>

            </div>

            {/* Interactive Detail Section (Hidden until cell clicked) */}
            <AnimatePresence>
              {selectedDprDetail && (
                <DprDetailsPanel 
                  detail={selectedDprDetail}
                  onClose={handleCloseDetail}
                />
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>

      {/* Slide-in Right Details Drawer Panel */}
      <AnimatePresence>
        {selectedDprDrawer && (
          <DprDrawer 
            dpr={selectedDprDrawer}
            onClose={handleCloseDetail}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DPRStripChart;
