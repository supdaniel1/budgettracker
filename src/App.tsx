import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import ProtectedRoute from './components/layout/ProtectedRoute';
import BottomNav from './components/layout/BottomNav';

// Auth
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';

// Main pages
import Dashboard from './components/dashboard/Dashboard';
import Wallets from './components/wallets/Wallets';
import Analytics from './components/analytics/Analytics';
import Profile from './components/profile/Profile';
import Subscription from './components/subscription/Subscription';
import HelpCenter from './components/help/HelpCenter';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <>
                    <Dashboard />
                    <BottomNav />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/wallets"
              element={
                <ProtectedRoute>
                  <>
                    <Wallets />
                    <BottomNav />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <>
                    <Analytics />
                    <BottomNav />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <>
                    <Profile />
                    <BottomNav />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/subscription"
              element={
                <ProtectedRoute>
                  <Subscription />
                </ProtectedRoute>
              }
            />

            <Route
              path="/help"
              element={
                <ProtectedRoute>
                  <HelpCenter />
                </ProtectedRoute>
              }
            />

            {/* Redirect root to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
};

export default App;
