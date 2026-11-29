import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Layout & Pages
import PublicLayout from './components/layout/PublicLayout';
import LandingPage from './pages/public/LandingPage';
import AboutPage from './pages/public/AboutPage';
import FeaturesPage from './pages/public/FeaturesPage';
import ContactPage from './pages/public/ContactPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

// Dashboard Layout & Pages
import DashboardLayout from './components/layout/DashboardLayout';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import FarmProfile from './pages/dashboard/FarmProfile';
import CropSelection from './pages/dashboard/CropSelection';
import DiseaseDetection from './pages/dashboard/DiseaseDetection';
import PreventiveAlerts from './pages/dashboard/PreventiveAlerts';
import DiseaseAdvisory from './pages/dashboard/DiseaseAdvisory';
import GrowthMonitoring from './pages/dashboard/GrowthMonitoring';
import YieldPrediction from './pages/dashboard/YieldPrediction';
import MarketPrediction from './pages/dashboard/MarketPrediction';
import PredictionHistory from './pages/dashboard/PredictionHistory';
import Settings from './pages/dashboard/Settings';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Protected Farmer Dashboard Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardOverview />} />
            <Route path="farm-profile" element={<FarmProfile />} />
            <Route path="crop-selection" element={<CropSelection />} />
            <Route path="disease-detection" element={<DiseaseDetection />} />
            <Route path="preventive-alerts" element={<PreventiveAlerts />} />
            <Route path="disease-advisory" element={<DiseaseAdvisory />} />
            <Route path="growth-monitoring" element={<GrowthMonitoring />} />
            <Route path="yield-prediction" element={<YieldPrediction />} />
            <Route path="market-prediction" element={<MarketPrediction />} />
            <Route path="prediction-history" element={<PredictionHistory />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
