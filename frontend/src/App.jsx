import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import RatingPage from './pages/RatingPage';
import RolePermissionPage from './pages/RolePermissionPage';
import RoadSummaryPage from './pages/RoadSummaryPage';
import RatingDetailPage from './pages/RatingDetailPage';
import DashboardPage from './pages/DashboardPage';
import ClonePage from './pages/ClonePage';
import NotificationPage from './pages/NotificationPage';
import UserManagementPage from './pages/UserManagementPage';
import UserInsightsPage from './pages/UserInsightsPage';
import StripChartPage from './pages/StripChartPage';
import DPRStripChart from './pages/DPRStripChart';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/strip-chart" element={<StripChartPage />} />
      <Route path="/dpr-strip-chart" element={<DPRStripChart />} />
      <Route path="/demo" element={<ClonePage />} />
      <Route path="/notifications" element={<NotificationPage />} />
      <Route path="/users" element={<UserManagementPage />} />
      <Route path="/user-insights" element={<UserInsightsPage />} />
      <Route path="/user-insights/:userId" element={<UserInsightsPage />} />
      <Route path="/rating" element={<RatingPage />} />
      <Route path="/role" element={<RolePermissionPage />} />
      <Route path="/rating/:roadId" element={<RoadSummaryPage />} />
      <Route path="/rating/:roadId/detail/:detailId" element={<RatingDetailPage />} />
    </Routes>
  );
}
 
export default App;
