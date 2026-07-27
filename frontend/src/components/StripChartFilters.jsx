import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdKeyboardArrowDown, MdFileDownload } from 'react-icons/md';
import { projectCoordinates } from '../data/projectCoordinates';

const CustomFilterDropdown = ({ label, value, options, onChange, minWidth = '220px' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative select-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{ minWidth }}
        className="h-[42px] px-4 rounded-[10px] bg-black/45 border border-green-500/20 hover:border-green-500/40 shadow-[0_0_10px_rgba(34,197,94,0.02)] hover:shadow-[0_0_15px_rgba(34,197,94,0.12)] transition-all duration-300 text-left flex items-center justify-between gap-4"
      >
        <div className="flex flex-col justify-center min-w-0">
          <span className="text-[8px] font-bold text-green-400/80 uppercase tracking-wider leading-none mb-1">
            {label}
          </span>
          <span className="text-xs font-bold text-white leading-none truncate">
            {value}
          </span>
        </div>
        <MdKeyboardArrowDown 
          className={`text-lg text-green-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 mt-2 w-full bg-[#07160e] border border-green-500/20 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.65)] overflow-hidden z-50 py-1.5 max-h-[220px] overflow-y-auto custom-scrollbar"
          >
            {options.map((opt) => {
              const isSelected = opt === value;
              return (
                <button
                  key={opt}
                  onClick={() => {
                    onChange(opt);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center px-4 py-2 text-xs font-semibold transition-colors text-left ${
                    isSelected 
                      ? 'bg-green-600/90 text-white' 
                      : 'text-gray-300 hover:text-white hover:bg-green-500/10'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProjectFilterDropdown = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isOpen) setSearchQuery('');
  }, [isOpen]);

  const filteredOptions = options.filter(opt =>
    opt.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Find label matching selected ID
  const selectedLabel = options.find(opt => opt.id === value)?.fullName || value;

  return (
    <div ref={dropdownRef} className="relative select-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-[42px] px-4 rounded-[10px] bg-black/45 border border-green-500/20 hover:border-green-500/40 shadow-[0_0_10px_rgba(34,197,94,0.02)] hover:shadow-[0_0_15px_rgba(34,197,94,0.12)] transition-all duration-300 text-left flex items-center justify-between gap-4 w-[280px]"
      >
        <div className="flex flex-col justify-center min-w-0">
          <span className="text-[8px] font-bold text-green-400/80 uppercase tracking-wider leading-none mb-1">
            {label}
          </span>
          <span className="text-xs font-bold text-white leading-none truncate">
            {selectedLabel}
          </span>
        </div>
        <MdKeyboardArrowDown 
          className={`text-lg text-green-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 mt-2 w-full bg-[#07160e] border border-green-500/20 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.65)] overflow-hidden z-50 py-1.5 flex flex-col"
          >
            {/* Search Input */}
            <div className="px-3 py-2 border-b border-green-500/10">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project..."
                className="w-full h-8 px-2.5 rounded-lg bg-black/35 border border-green-500/20 hover:border-green-500/40 focus:border-green-500 text-white placeholder-gray-500 text-xs font-semibold outline-none transition-all"
              />
            </div>

            {/* Options list */}
            <div className="max-h-[220px] overflow-y-auto custom-scrollbar flex flex-col py-1">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => {
                  const isSelected = opt.id === value;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        onChange(opt.id);
                        setIsOpen(false);
                      }}
                      className={`flex w-full items-center px-4 py-2.5 text-xs font-semibold transition-colors text-left ${
                        isSelected 
                          ? 'bg-green-600 text-white' 
                          : 'text-gray-300 hover:text-white hover:bg-green-500/10'
                      }`}
                    >
                      {opt.fullName}
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-3 text-xs font-semibold text-gray-500 text-center">
                  No projects found
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StripChartFilters = ({ selectedProject, onProjectChange, selectedCategory, onCategoryChange }) => {
  // Parse dynamic project options from coordinates master file
  const projectOptions = React.useMemo(() => {
    return Object.entries(projectCoordinates).map(([key, data]) => {
      // Clean suffixes for neat labels matching user's expected style
      const cleanName = data.full_name
        .replace(/\b(Private|Pvt|Ltd|Limited|Corporation)\b/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
      return {
        id: key,
        fullName: `${key} - ${cleanName}`
      };
    });
  }, []);

  const categoryOptions = [
    'All Categories',
    'Roadway',
    'Road Signage and Furniture',
    'Project Facilities',
    'Structures',
    'ATMS',
    'TMS',
    'Landscaping'
  ];

  const handleExport = () => {
    alert(`Exporting current report to Excel:\nProject: ${selectedProject}\nCategory: ${selectedCategory}`);
  };

  return (
    <div className="flex items-center gap-3 select-none">
      <ProjectFilterDropdown
        label="Road Project"
        value={selectedProject}
        options={projectOptions}
        onChange={onProjectChange}
      />
      <CustomFilterDropdown
        label="Category"
        value={selectedCategory}
        options={categoryOptions}
        onChange={onCategoryChange}
        minWidth="160px"
      />
      <button
        onClick={handleExport}
        className="h-[42px] px-4 rounded-[10px] bg-transparent border border-green-500/80 text-green-500 hover:bg-green-500/10 hover:shadow-[0_0_15px_rgba(34,197,94,0.25)] transition-all duration-300 flex items-center gap-2 font-bold text-xs shrink-0"
      >
        <MdFileDownload className="text-lg" />
        <span>Export to Excel</span>
      </button>
    </div>
  );
};

export default StripChartFilters;
