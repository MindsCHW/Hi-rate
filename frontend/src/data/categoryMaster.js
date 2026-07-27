export const categoryMaster = {
  'Roadway': {
    assets: [
      { name: 'Kerb', symbol: 'green-triangle', color: '#16a34a' },
      { name: 'Drainage', symbol: 'blue-diamond', color: '#2563eb' },
      { name: 'Shoulder', symbol: 'orange-square', color: '#f97316' },
      { name: 'Pavement', symbol: 'red-circle', color: '#dc2626' },
      { name: 'Road Marking', symbol: 'black-plus', color: '#0f172a' },
      { name: 'Median', symbol: 'brown-circle', color: '#854d0e' },
      { name: 'Crash Barrier', symbol: 'blue-star', color: '#1d4ed8' },
      { name: 'Culvert', symbol: 'purple-x', color: '#9333ea' },
      { name: 'Road Furniture', symbol: 'red-circle', color: '#dc2626' },
      { name: 'Vegetation', symbol: 'purple-x', color: '#9333ea' },
      { name: 'Delineators', symbol: 'blue-star', color: '#1d4ed8' }
    ],
    legends: [
      { symbol: 'red-circle', color: '#dc2626', category: 'Pavement', desc: 'Potholes / Cracks / Rutting' },
      { symbol: 'green-triangle', color: '#16a34a', category: 'Kerb', desc: 'Broken / Settled Kerb' },
      { symbol: 'blue-diamond', color: '#2563eb', category: 'Drainage', desc: 'Blocked Drain / Damage' },
      { symbol: 'orange-square', color: '#f97316', category: 'Shoulder', desc: 'Edge Break / Drop Off' }
    ]
  },
  'Road Signage and Furniture': {
    assets: [
      { name: 'Traffic Signs', symbol: 'blue-star', color: '#1d4ed8' },
      { name: 'Sign Boards', symbol: 'blue-star', color: '#1d4ed8' },
      { name: 'Gantry', symbol: 'black-plus', color: '#0f172a' },
      { name: 'Delineators', symbol: 'blue-star', color: '#1d4ed8' },
      { name: 'Highway Lighting', symbol: 'brown-circle', color: '#854d0e' },
      { name: 'VMS', symbol: 'purple-x', color: '#9333ea' },
      { name: 'Traffic Lights', symbol: 'red-circle', color: '#dc2626' }
    ],
    legends: [
      { symbol: 'blue-star', color: '#1d4ed8', category: 'Traffic Signs', desc: 'Missing / Damaged Signs' },
      { symbol: 'brown-circle', color: '#854d0e', category: 'Highway Lighting', desc: 'Non Functional Lights' },
      { symbol: 'purple-x', color: '#9333ea', category: 'VMS', desc: 'Display Issue' }
    ]
  },
  'Project Facilities': {
    assets: [
      { name: 'Bus Bay', symbol: 'orange-square', color: '#f97316' },
      { name: 'Toilet Block', symbol: 'red-circle', color: '#dc2626' },
      { name: 'Truck Lay Bay', symbol: 'brown-circle', color: '#854d0e' },
      { name: 'Fuel Station', symbol: 'blue-star', color: '#1d4ed8' },
      { name: 'Parking Area', symbol: 'blue-diamond', color: '#2563eb' },
      { name: 'Rest Area', symbol: 'green-triangle', color: '#16a34a' },
      { name: 'Weigh Bridge', symbol: 'black-plus', color: '#0f172a' }
    ],
    legends: [
      { symbol: 'green-triangle', color: '#16a34a', category: 'Rest Area', desc: 'Amenities / Restroom Issue' },
      { symbol: 'red-circle', color: '#dc2626', category: 'Toilet Block', desc: 'Sanitation / Water Issue' },
      { symbol: 'orange-square', color: '#f97316', category: 'Bus Bay', desc: 'Structure / Shelter Damage' }
    ]
  },
  'Structures': {
    assets: [
      { name: 'Major Bridge', symbol: 'brown-circle', color: '#854d0e' },
      { name: 'Minor Bridge', symbol: 'brown-circle', color: '#854d0e' },
      { name: 'ROB', symbol: 'green-triangle', color: '#16a34a' },
      { name: 'RUB', symbol: 'green-triangle', color: '#16a34a' },
      { name: 'Culvert', symbol: 'black-plus', color: '#0f172a' },
      { name: 'Bearing', symbol: 'orange-square', color: '#f97316' },
      { name: 'Expansion Joint', symbol: 'red-circle', color: '#dc2626' },
      { name: 'Parapet Wall', symbol: 'blue-star', color: '#1d4ed8' },
      { name: 'Drainage Spout', symbol: 'purple-x', color: '#9333ea' },
      { name: 'Approach Settlement', symbol: 'orange-square', color: '#f97316' },
      { name: 'Scouring', symbol: 'blue-diamond', color: '#2563eb' }
    ],
    legends: [
      { symbol: 'black-plus', color: '#0f172a', category: 'Culvert', desc: 'Siltation / Crack / Clogging' },
      { symbol: 'brown-circle', color: '#854d0e', category: 'Minor Bridge', desc: 'Slab Spalling / Foundation' },
      { symbol: 'red-circle', color: '#dc2626', category: 'Expansion Joint', desc: 'Movement / Gap Damage' }
    ]
  },
  'TMS': {
    assets: [
      { name: 'Automatic Barrier', symbol: 'orange-square', color: '#f97316' },
      { name: 'AVC', symbol: 'blue-diamond', color: '#2563eb' },
      { name: 'Incident Camera', symbol: 'purple-x', color: '#9333ea' },
      { name: 'LPIC Camera', symbol: 'purple-x', color: '#9333ea' },
      { name: 'Keyboard', symbol: 'black-plus', color: '#0f172a' },
      { name: 'Monitor', symbol: 'black-plus', color: '#0f172a' },
      { name: 'OLSL', symbol: 'brown-circle', color: '#854d0e' },
      { name: 'SWB', symbol: 'green-triangle', color: '#16a34a' },
      { name: 'Traffic Light', symbol: 'red-circle', color: '#dc2626' },
      { name: 'VMD', symbol: 'blue-star', color: '#1d4ed8' },
      { name: 'WIM', symbol: 'blue-star', color: '#1d4ed8' }
    ],
    legends: [
      { symbol: 'purple-x', color: '#9333ea', category: 'Incident Camera', desc: 'Feed Loss / Lens Dirty' },
      { symbol: 'brown-circle', color: '#854d0e', category: 'OLSL', desc: 'Signal Light Out' },
      { symbol: 'blue-star', color: '#1d4ed8', category: 'WIM', desc: 'Calibration Error' }
    ]
  },
  'ATMS': {
    assets: [
      { name: 'CCTV Camera', symbol: 'purple-x', color: '#9333ea' },
      { name: 'Incident Detection System', symbol: 'black-plus', color: '#0f172a' },
      { name: 'Traffic Monitoring System', symbol: 'blue-diamond', color: '#2563eb' },
      { name: 'Weather Monitoring', symbol: 'orange-square', color: '#f97316' },
      { name: 'Emergency Call Box', symbol: 'red-circle', color: '#dc2626' }
    ],
    legends: [
      { symbol: 'purple-x', color: '#9333ea', category: 'CCTV Camera', desc: 'Signal Dropout / Pan-Tilt Fail' },
      { symbol: 'red-circle', color: '#dc2626', category: 'Emergency Call Box', desc: 'Non Functional / No Tone' }
    ]
  },
  'Landscaping': {
    assets: [
      { name: 'Plantation', symbol: 'purple-x', color: '#9333ea' },
      { name: 'Grass Area', symbol: 'brown-circle', color: '#854d0e' },
      { name: 'Median Plantation', symbol: 'green-triangle', color: '#16a34a' },
      { name: 'Shrubs', symbol: 'orange-square', color: '#f97316' },
      { name: 'Trees', symbol: 'green-triangle', color: '#16a34a' }
    ],
    legends: [
      { symbol: 'purple-x', color: '#9333ea', category: 'Plantation', desc: 'Dry plants / Needs pruning' },
      { symbol: 'green-triangle', color: '#16a34a', category: 'Median Plantation', desc: 'Unwatered / Dry Plants' }
    ]
  }
};

export const getAllMasterCategories = () => {
  const allAssets = [];
  const allLegends = [];
  const seenAssets = new Set();
  const seenLegends = new Set();

  Object.values(categoryMaster).forEach(cat => {
    cat.assets.forEach(asset => {
      if (!seenAssets.has(asset.name)) {
        seenAssets.add(asset.name);
        allAssets.push(asset);
      }
    });
    cat.legends.forEach(legend => {
      if (!seenLegends.has(legend.category)) {
        seenLegends.add(legend.category);
        allLegends.push(legend);
      }
    });
  });

  return { 
    assets: allAssets.slice(0, 11), 
    legends: allLegends 
  };
};
