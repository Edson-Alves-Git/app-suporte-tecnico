import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import MainLayout from './components/layout/MainLayout';

// Lazy loading das páginas para melhor performance
const Dashboard     = lazy(() => import('./pages/Dashboard'));
const UserDashboard = lazy(() => import('./pages/UserDashboard'));
const Inventory     = lazy(() => import('./pages/Inventory'));
const Reports       = lazy(() => import('./pages/Reports'));
const MyTickets     = lazy(() => import('./pages/MyTickets'));
const Settings      = lazy(() => import('./pages/Settings'));
const TicketDetail  = lazy(() => import('./pages/TicketDetail'));
const Login         = lazy(() => import('./pages/Login'));
const Register      = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));

const PageLoader = () => (
  <div className="flex-1 flex items-center justify-center min-h-[400px]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin" />
      <p className="text-sm text-on-surface-variant">Carregando...</p>
    </div>
  </div>
);

// Guard: requer autenticação
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="w-10 h-10 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin" />
    </div>
  );
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

// Guard: somente técnico/admin
const TechnicianRoute = ({ children }: { children: React.ReactNode }) => {
  const { isTechnician, isLoading } = useAuth();
  if (isLoading) return <PageLoader />;
  return isTechnician ? <>{children}</> : <Navigate to="/" replace />;
};

function AppRoutes() {
  const { user, isTechnician } = useAuth();

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Rotas públicas */}
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />
        <Route path="/forgot-password" element={user ? <Navigate to="/" replace /> : <ForgotPassword />} />

        {/* Rotas protegidas */}
        <Route path="/*" element={
          <ProtectedRoute>
            <MainLayout>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Dashboard adaptativo por perfil */}
                  <Route path="/" element={isTechnician ? <Dashboard /> : <UserDashboard />} />

                  {/* Rotas de técnico/admin */}
                  <Route path="/inventory" element={
                    <TechnicianRoute><Inventory /></TechnicianRoute>
                  } />
                  <Route path="/reports" element={
                    <TechnicianRoute><Reports /></TechnicianRoute>
                  } />

                  {/* Rotas comuns */}
                  <Route path="/tickets" element={<MyTickets />} />
                  <Route path="/tickets/:id" element={<TicketDetail />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </MainLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <AppRoutes />
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
