import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { cn } from '../utils/cn';
import { MdStarRate, MdPerson, MdChevronLeft, MdChevronRight, MdClose, MdDashboard, MdContentCopy, MdCheck, MdNotifications, MdGroup, MdAnalytics } from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';

const projectOptions = [
  'ADTPL', 'APEL', 'BFHL', 'BWHPL', 'DATL', 'DHMEPL', 'FRHL', 'GAEPL',
  'JMTPL', 'JUHPL', 'KETPL', 'KHEPL', 'KMTPL', 'KTIPL', 'MBEL', 'MHPL',
  'MKTPL', 'MSHP', 'NAM', 'NDEPL', 'NKTPL', 'SIPL', 'SMTPL', 'SPPL',
  'WMPTL', 'WUPTL', 'WVEL'
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedProject = searchParams.get('project');
  
  // Sidebar collapsed by default on desktop, but persist user preference
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const savedState = localStorage.getItem('hiRateSidebarCollapsed');
    return savedState !== null ? JSON.parse(savedState) : true;
  });

  useEffect(() => {
    localStorage.setItem('hiRateSidebarCollapsed', JSON.stringify(isCollapsed));
  }, [isCollapsed]);
  
  // Mobile drawer state
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Dropdown menu state (opened on double click)
  const [openMenu, setOpenMenu] = useState(null);
  const sidebarRef = useRef(null);

  // Single click expandable submenu state for Dashboard
  const [isDashboardOpen, setIsDashboardOpen] = useState(() => {
    return location.pathname === '/dashboard' || location.pathname === '/strip-chart' || location.pathname === '/dpr-strip-chart';
  });

  // Sync isDashboardOpen on active route changes
  useEffect(() => {
    if (location.pathname === '/dashboard' || location.pathname === '/strip-chart' || location.pathname === '/dpr-strip-chart') {
      setIsDashboardOpen(true);
    }
  }, [location.pathname]);

  // Close openMenu and isDashboardOpen (if collapsed) when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setOpenMenu(null);
        if (isCollapsed) {
          setIsDashboardOpen(false);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCollapsed]);

  useEffect(() => {
    const handler = () => setIsMobileOpen(prev => !prev);
    window.addEventListener('toggle-mobile-sidebar', handler);
    return () => window.removeEventListener('toggle-mobile-sidebar', handler);
  }, []);

  const menuItems = [
    { name: 'Dashboard', icon: MdDashboard, path: '/dashboard' },
    { name: 'Rating', icon: MdStarRate, path: '/rating' },
    { name: 'Role', icon: MdPerson, path: '/role' },
    { name: 'Clone Page', icon: MdContentCopy, path: '/demo' },
    { name: 'Notifications', icon: MdNotifications, path: '/notifications' },
    { name: 'Users', icon: MdGroup, path: '/users' },
    { name: 'User Insights', icon: MdAnalytics, path: '/user-insights' },
  ];

  // Helper to get active project from either query param or path
  const getCurrentProject = () => {
    const fromQuery = searchParams.get('project');
    if (fromQuery) return fromQuery.toUpperCase();
    
    const pathParts = location.pathname.split('/');
    if (pathParts.length >= 3 && pathParts[1] === 'rating') {
      return pathParts[2].toUpperCase();
    }
    return null;
  };

  const activeProject = getCurrentProject();

  const handleNav = (path, proj) => {
    const targetProj = proj || activeProject;
    if (targetProj) {
      if (path === '/rating') navigate(`${path}/${targetProj}`);
      else navigate(`${path}?project=${targetProj}`);
    } else {
      navigate(path);
    }
    setIsMobileOpen(false); // Close mobile drawer after navigation
  };

  const clickTimeout = useRef(null);

  const handleSidebarClick = (item) => {
    const isDashboard = item.name === 'Dashboard';
    
    if (isDashboard) {
      if (clickTimeout.current) {
        // Double click detected - toggle original project selector menu
        clearTimeout(clickTimeout.current);
        clickTimeout.current = null;
        setOpenMenu(prev => prev === item.name ? null : item.name);
      } else {
        // First click (single-click delayed by 250ms)
        clickTimeout.current = setTimeout(() => {
          clickTimeout.current = null;
          // Toggle submenu expansion
          setIsDashboardOpen(prev => !prev);
          // Navigate to dashboard if not already there
          handleNav(item.path);
        }, 250); // 250ms delay to wait for second click
      }
    } else {
      handleNav(item.path);
    }
  };

  // The actual Sidebar content component to render for both Desktop and Mobile
  const renderSidebarContent = (isMobile) => (
    <div ref={sidebarRef} className={cn(
      "bg-white rounded-[20px] border border-green-500/30 shadow-[0_4px_24px_rgb(0,0,0,0.06)] flex flex-col relative transition-all duration-300",
      isMobile ? "w-64 h-full" : isCollapsed ? "w-[84px] h-[calc(100vh-80px)]" : "w-64 h-[calc(100vh-80px)]"
    )}>
      
      {/* Desktop Expand/Collapse Toggle Button */}
      {!isMobile && (
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute top-4 -right-[20px] w-5 h-10 bg-white border border-green-500/30 border-l-0 rounded-r-full flex items-center justify-center text-gray-400 hover:text-green-500 hover:border-green-500 z-10 transition-colors cursor-pointer -translate-x-px"
        >
          {isCollapsed ? <MdChevronRight className="text-xl -ml-1" /> : <MdChevronLeft className="text-xl -ml-1" />}
        </button>
      )}

      {/* Mobile Close Button */}
      {isMobile && (
        <div className="flex justify-end p-4 pb-0">
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-green-600 bg-gray-50 rounded-full"
          >
            <MdClose className="text-xl" />
          </button>
        </div>
      )}

      <div className="flex-1 py-6 px-3.5 relative z-50">
        <ul className="flex flex-col gap-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isDashboard = item.name === 'Dashboard';
            // Dashboard is active if we are on /dashboard, /strip-chart, or /dpr-strip-chart
            const isActive = isDashboard 
              ? (location.pathname === '/dashboard' || location.pathname === '/strip-chart' || location.pathname === '/dpr-strip-chart')
              : location.pathname.startsWith(item.path);
            
            return (
              <li 
                key={item.path} 
                className="relative flex flex-col"
              >
                <button
                  onClick={() => handleSidebarClick(item)}
                  className={cn(
                    "flex w-full items-center gap-3.5 px-3 py-3 rounded-[12px] text-sm font-medium transition-all duration-300 border",
                    isActive 
                      ? "bg-gradient-to-r from-green-500 to-green-400 border-transparent text-white shadow-md shadow-green-500/25" 
                      : "bg-white border-gray-200 text-gray-500 hover:bg-green-50 hover:border-green-400 hover:text-green-600 group"
                  )}
                >
                  <Icon className={cn(
                    "text-[22px] shrink-0 transition-colors duration-300",
                    isActive ? "text-yellow-100" : "text-gray-400 group-hover:text-green-500"
                  )} />
                  
                  <span 
                    className={cn(
                      "whitespace-nowrap transition-all duration-300 overflow-hidden text-left flex-1 flex items-center justify-between",
                      !isMobile && isCollapsed ? "opacity-0 w-0 max-w-0" : "opacity-100 w-auto max-w-[200px]"
                    )}
                  >
                    <span>{item.name}</span>
                    {isDashboard && (
                      <span className="text-[10px] ml-1.5 opacity-80 shrink-0">
                        {isDashboardOpen ? '▲' : '▼'}
                      </span>
                    )}
                  </span>
                </button>

                {/* Inline Dropdown for Dashboard (when sidebar is expanded or on mobile) */}
                {isDashboard && (!isCollapsed || isMobile) && (
                  <AnimatePresence initial={false}>
                    {isDashboardOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden flex flex-col pl-[42px] mt-1.5 gap-1"
                      >
                        <button
                          onClick={() => handleNav('/strip-chart')}
                          className={cn(
                            "flex w-full items-center gap-2 px-3 py-2.5 rounded-[10px] text-xs font-semibold border transition-all duration-300 text-left",
                            location.pathname === '/strip-chart'
                              ? "bg-[#5cb85c] text-white border-transparent shadow-sm shadow-green-500/10"
                              : "bg-transparent border-transparent text-gray-500 hover:bg-green-50 hover:text-green-600"
                          )}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                          Strip Chart
                        </button>
                        <button
                          onClick={() => handleNav('/dpr-strip-chart')}
                          className={cn(
                            "flex w-full items-center gap-2 px-3 py-2.5 rounded-[10px] text-xs font-semibold border transition-all duration-300 text-left",
                            location.pathname === '/dpr-strip-chart'
                              ? "bg-[#5cb85c] text-white border-transparent shadow-sm shadow-green-500/10"
                              : "bg-transparent border-transparent text-gray-500 hover:bg-green-50 hover:text-green-600"
                          )}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                          DPR Strip Chart
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* Floating Dropdown for Strip Chart (when sidebar is collapsed on desktop) */}
                {isDashboard && isCollapsed && !isMobile && (
                  <AnimatePresence>
                    {isDashboardOpen && openMenu !== 'Dashboard' && (
                      <motion.div
                        initial={{ opacity: 0, x: -10, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-[100] w-48 bg-white border border-gray-100 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] overflow-hidden left-[calc(100%+16px)] top-0"
                      >
                        <div className="bg-gray-50/80 px-4 py-2 border-b border-gray-100">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dashboard</span>
                        </div>
                        <div className="p-1.5 flex flex-col gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNav('/strip-chart');
                              setIsDashboardOpen(false);
                            }}
                            className={cn(
                              "flex w-full items-center gap-2 px-3 py-2 rounded-[8px] text-xs font-semibold border transition-all duration-300 text-left",
                              location.pathname === '/strip-chart'
                                ? "bg-[#5cb85c] text-white border-transparent shadow-sm"
                                : "bg-transparent border-transparent text-gray-500 hover:bg-green-50 hover:text-green-600"
                            )}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                            Strip Chart
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNav('/dpr-strip-chart');
                              setIsDashboardOpen(false);
                            }}
                            className={cn(
                              "flex w-full items-center gap-2 px-3 py-2 rounded-[8px] text-xs font-semibold border transition-all duration-300 text-left",
                              location.pathname === '/dpr-strip-chart'
                                ? "bg-[#5cb85c] text-white border-transparent shadow-sm"
                                : "bg-transparent border-transparent text-gray-500 hover:bg-green-50 hover:text-green-600"
                            )}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                            DPR Strip Chart
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* Double-Click Sub-Menu for Dashboard (Original Project Selector Dropdown) */}
                <AnimatePresence>
                  {openMenu === 'Dashboard' && isDashboard && (
                    <motion.div
                      initial={{ opacity: 0, x: -10, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        "absolute z-[100] w-56 bg-white border border-gray-100 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] overflow-hidden",
                        isMobile ? "left-12 top-14" : "left-[calc(100%+16px)] top-0"
                      )}
                    >
                      <div className="bg-gray-50/80 px-4 py-2.5 border-b border-gray-100 backdrop-blur-sm flex justify-between items-center">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Select Project</span>
                        <button onClick={() => setOpenMenu(null)} className="text-gray-400 hover:text-gray-600">
                          <MdClose className="text-sm" />
                        </button>
                      </div>
                      <div className="max-h-[300px] overflow-y-auto custom-dropdown-scrollbar py-1.5 flex flex-col px-2 gap-1">
                        {projectOptions.map(proj => {
                          const isSelected = activeProject === proj;
                          return (
                            <button 
                              key={proj} 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNav(item.path, proj);
                                setOpenMenu(null);
                              }}
                              className={cn(
                                "flex items-center justify-between px-3 py-2 text-sm transition-all duration-200 rounded-md relative group",
                                isSelected 
                                  ? "bg-[#5cb85c] text-[#fcefb4] font-medium shadow-sm" 
                                  : "text-gray-800 hover:text-green-700 hover:bg-green-50 font-medium"
                              )}
                            >
                              <span className="relative z-10">{proj}</span>
                              {isSelected && <MdCheck className="text-lg text-[#fcefb4]" />}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar wrapper */}
      <motion.div 
        initial={false}
        animate={{ width: isCollapsed ? 100 : 272 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="shrink-0 hidden md:flex items-center justify-center pl-4 pr-1 relative z-[999]"
      >
        {renderSidebarContent(false)}
      </motion.div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative p-4 h-full"
            >
              {renderSidebarContent(true)}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
