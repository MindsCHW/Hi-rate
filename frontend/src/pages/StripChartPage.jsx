import React, { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StripChartFilters from '../components/StripChartFilters';
import ProjectInfoCard from '../components/ProjectInfoCard';
import IssueSummaryCards from '../components/IssueSummaryCards';
import HorizontalChainageChart from '../components/HorizontalChainageChart';
import StripChartFooter from '../components/StripChartFooter';
import { MdMap } from 'react-icons/md';
import { projectCoordinates } from '../data/projectCoordinates';
import { categoryMaster } from '../data/categoryMaster';

// Helper to determine deterministic project metadata dynamically based on ID and Category
const getProjectMetadata = (projectId, selectedCategory) => {
  // Generate seed hash from projectId + selectedCategory
  let hash = 0;
  const seedString = `${projectId}-${selectedCategory}`;
  for (let i = 0; i < seedString.length; i++) {
    hash += seedString.charCodeAt(i);
  }

  // Determine length dynamically from projectCoordinates if it exists
  const coords = projectCoordinates[projectId];
  let length = 187.000;
  if (coords && coords.start_chainage !== undefined && coords.end_chainage !== undefined) {
    length = Math.abs(coords.end_chainage - coords.start_chainage);
  } else {
    const fallbackLengths = {
      APEL: 187.000,
      ADTPL: 122.500,
      BFHL: 96.000,
      BWHPL: 144.200,
      DATL: 180.000
    };
    length = fallbackLengths[projectId] || (50 + (hash % 120) + (hash % 10) / 10);
  }

  // Generate dynamic Date based on category & project (e.g. within last few months)
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = 1 + (hash % 28);
  const monthIdx = hash % 12;
  const year = 2023 + (hash % 2); // 2023 or 2024
  const hour = 8 + (hash % 11);
  const minute = (hash * 4) % 60;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour;

  const inspectionDate = `${day.toString().padStart(2, '0')}-${months[monthIdx]}-${year}`;
  const generatedDate = `${day.toString().padStart(2, '0')}-${months[monthIdx]}-${year} ${displayHour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${ampm}`;

  // Dynamic version e.g. v1.[hash % 4].[hash % 9]
  const major = 1 + (hash % 2);
  const minor = (hash % 5);
  const patch = (hash % 10);
  const version = `v${major}.${minor}.${patch}`;

  const cleanName = projectCoordinates[projectId]
    ? projectCoordinates[projectId].full_name.replace(/\b(Private|Pvt|Ltd|Limited|SPV Name\s*:\s*)\b/gi, '').trim()
    : `${projectId} Expressway`;

  return {
    name: `${projectId} - ${cleanName}`,
    length,
    roadName: `${projectId} Main Carriageway`,
    inspectionDate,
    version,
    direction: `Start 0.000 Km to End ${length.toFixed(3)} Km`,
    generatedDate,
    category: selectedCategory === 'All Categories' ? 'Roadway (All Categories)' : selectedCategory
  };
};

// Helper to generate dynamic deterministic defects for a project mapped to category asset types
const generateDefectsForProject = (projectId, totalLength) => {
  let seed = 0;
  for (let i = 0; i < projectId.length; i++) {
    seed += projectId.charCodeAt(i);
  }

  const list = [];

  // Realistic options for different asset types
  const defectOptions = {
    'Pavement': ['Pothole', 'Rutting', 'Cracking', 'Bleeding'],
    'Shoulder': ['Edge Break', 'Drop-off', 'Shoulder Erosion', 'Settlement'],
    'Drainage': ['Blocked Drain', 'Median Drain Crack', 'Concrete Erosion'],
    'Kerb': ['Displacement', 'Broken Kerb', 'Chipped Paint'],
    'Vegetation': ['Overgrown Shrub', 'Sightline Obstruction', 'Dry Bush'],
    'Traffic Signs': ['Missing Warning Sign', 'Bent Speed Limit Sign', 'Faded Sign'],
    'Lighting': ['Non Functional Light', 'Flickering Bulb', 'Broken Post'],
    'VMS': ['Feed Loss', 'LED Matrix Out', 'Wrong Display'],
    'Incident Camera': ['Feed Loss', 'Lens Dirty', 'Pan-Tilt Fail'],
    'OLSL': ['Signal Light Out', 'Red light dead'],
    'WIM': ['Calibration Error', 'Sensor failure'],
    'CCTV Camera': ['Signal Dropout', 'Pan-Tilt Fail'],
    'VMS Board': ['LED Matrix Out', 'Controller dead'],
    'Median Plantation': ['Dry plants', 'Needs pruning'],
    'Culvert': ['Siltation', 'Concrete crack', 'Blockage'],
    'Minor Bridge': ['Slab spalling', 'Foundation erosion', 'Rusting handrail'],
    'Expansion Joint': ['Movement lock', 'Gap damage', 'Seal failure']
  };

  const defectImages = {
    'Pothole': 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80',
    'Rutting': 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80',
    'Cracking': 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=600&q=80',
    'Bleeding': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80',
    'Edge Break': 'https://images.unsplash.com/photo-1528652037986-0937a0eb52d2?auto=format&fit=crop&w=600&q=80',
    'Drop-off': 'https://images.unsplash.com/photo-1563223062-8e104e7978b6?auto=format&fit=crop&w=600&q=80',
    'Shoulder Erosion': 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
    'Blocked Drain': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80',
    'Median Drain Crack': 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80',
    'Displacement': 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=600&q=80',
    'Broken Kerb': 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80',
    'Overgrown Shrub': 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
    'Sightline Obstruction': 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
    'Missing Warning Sign': 'https://images.unsplash.com/photo-1596700779782-b7e2898dbf2e?auto=format&fit=crop&w=600&q=80',
    'Bent Speed Limit Sign': 'https://images.unsplash.com/photo-1596700779782-b7e2898dbf2e?auto=format&fit=crop&w=600&q=80',
    'Non Functional Light': 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80',
    'Feed Loss': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80',
    'Calibration Error': 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80',
    'Signal Dropout': 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=600&q=80',
    'LED Matrix Out': 'https://images.unsplash.com/photo-1596700779782-b7e2898dbf2e?auto=format&fit=crop&w=600&q=80',
    'Siltation': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80',
    'Slab spalling': 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80',
    'Movement lock': 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80'
  };

  // Loop through category master to generate deterministic defects
  Object.entries(categoryMaster).forEach(([catName, catData], catIdx) => {
    catData.assets.forEach((asset, assetIdx) => {
      const hasDefect = (seed + catIdx * 9 + assetIdx * 5) % 2 === 0;
      if (hasDefect) {
        const count = 1 + ((seed + catIdx + assetIdx) % 2); // 1 or 2 defects per active asset
        for (let j = 0; j < count; j++) {
          const offset = ((seed * (catIdx + 1) * (assetIdx + 2) * (j + 3)) % 100) / 100;
          const chainage = parseFloat((offset * totalLength).toFixed(1));
          
          const options = defectOptions[asset.name] || [`Damaged ${asset.name}`, `Settled ${asset.name}`];
          const defectName = options[(seed + j) % options.length];
          const severity = (seed + catIdx + assetIdx + j) % 3 === 0 ? 'High' : (seed + catIdx + assetIdx + j) % 3 === 1 ? 'Medium' : 'Low';
          const imageUrl = defectImages[defectName] || defectImages[asset.name] || 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&w=600&q=80';
          const issueId = `${projectId}-${catIdx}-${assetIdx}-${j}`;
          
          // Determine date based on seed
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const day = 1 + ((seed + catIdx) % 28);
          const monthIdx = (seed + assetIdx) % 12;
          const year = 2023 + ((seed + j) % 2);
          const inspectionDate = `${day.toString().padStart(2, '0')}-${months[monthIdx]}-${year}`;

          list.push({
            issueId,
            category: catName,
            assetType: asset.name,
            defect: defectName,
            severity,
            chainage,
            issueName: `${defectName} - ${severity} Severity`,
            imageUrl,
            inspectionDate,
            remarks: `Field inspection identified ${defectName.toLowerCase()} at coordinate KM ${chainage.toFixed(3)}. The maintenance team should execute immediate rectification.`
          });
        }
      }
    });
  });

  return list.sort((a, b) => a.chainage - b.chainage);
};

const StripChartPage = () => {
  const [selectedProject, setSelectedProject] = useState('APEL');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  // Sync dynamic properties with project and category context
  const projectMetadata = useMemo(() => getProjectMetadata(selectedProject, selectedCategory), [selectedProject, selectedCategory]);
  
  const projectDefects = useMemo(() => {
    return generateDefectsForProject(selectedProject, projectMetadata.length);
  }, [selectedProject, projectMetadata.length]);

  // Filter defects by selected category
  const filteredDefects = useMemo(() => {
    if (selectedCategory === 'All Categories') {
      return projectDefects;
    }
    return projectDefects.filter(d => d.category === selectedCategory);
  }, [projectDefects, selectedCategory]);

  const issueCounts = useMemo(() => {
    const total = filteredDefects.length;
    const critical = filteredDefects.filter(d => d.severity.toLowerCase() === 'high').length;
    const major = filteredDefects.filter(d => d.severity.toLowerCase() === 'medium').length;
    const minor = filteredDefects.filter(d => d.severity.toLowerCase() === 'low').length;
    return { total, critical, major, minor };
  }, [filteredDefects]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 p-4 lg:p-6 overflow-y-auto flex flex-col gap-6 custom-scrollbar bg-gray-50 select-none">
          
          {/* Top Filter Header Bar */}
          <div className="w-full bg-[#0a0f0d] rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-md border border-[#121c17] shrink-0">
            {/* Left: Title & Subtitle */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.15)]">
                <MdMap className="text-2xl" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-base tracking-wide leading-none font-black">
                  <span className="text-white">HiRATE</span>
                  <span className="text-green-500">- STRIP CHART</span>
                </div>
                <span className="text-[10px] font-semibold text-gray-400 mt-1 leading-none">
                  Linear Asset Inspection and Defect Mapping
                </span>
              </div>
            </div>

            {/* Right: Filters Dropdown Row */}
            <StripChartFilters 
              selectedProject={selectedProject}
              onProjectChange={setSelectedProject}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>

          {/* Metadata & Issue Cards Row */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch w-full shrink-0">
            <ProjectInfoCard metadata={projectMetadata} />
            <IssueSummaryCards counts={issueCounts} />
          </div>

          {/* Section Separator Divider */}
          <hr className="border-gray-200/80 my-1 shrink-0" />

          {/* Main Horizontal Strip Chart Section */}
          <div className="shrink-0">
            <HorizontalChainageChart 
              selectedCategory={selectedCategory} 
              totalLength={projectMetadata.length}
              defects={filteredDefects}
            />
          </div>

          {/* Bottom Columns & KPI Footer Sections */}
          <div className="shrink-0">
            <StripChartFooter 
              selectedCategory={selectedCategory}
              totalLength={projectMetadata.length}
              defects={filteredDefects}
              counts={issueCounts}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default StripChartPage;
