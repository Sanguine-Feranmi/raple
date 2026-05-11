import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Sidebar             from './components/Sidebar';
import Topbar              from './components/Topbar';
import HorizontalLayout    from './layouts/HorizontalLayout';
import Dashboard           from './pages/Dashboard';
import CalendarPage        from './pages/CalendarPage';
import KanbanPage          from './pages/KanbanPage';
import FileManagerPage     from './pages/FileManagerPage';
import ProfilePage         from './pages/ProfilePage';
import AccountSettingPage  from './pages/AccountSettingPage';
import InvoicePage         from './pages/InvoicePage';
import InvoiceDetailPage   from './pages/InvoiceDetailPage';
import BillingPage         from './pages/BillingPage';
import PricingPlansPage    from './pages/PricingPlansPage';
import FAQsPage            from './pages/FAQsPage';
import BlankPage           from './pages/BlankPage';
import LoginPage           from './pages/auth/LoginPage';
import RegisterPage        from './pages/auth/RegisterPage';
import CardsPage           from './pages/components/CardsPage';
import TablePage           from './pages/components/TablePage';
import FormElementsPage    from './pages/components/FormElementsPage';
import WidgetsPage         from './pages/components/WidgetsPage';
import DocumentationPage   from './pages/components/DocumentationPage';
import { useSettings }     from './context/SettingsContext';
import { useAuth }         from './context/AuthContext';
import { ROUTES }          from './utils/routes';

// Guard: redirects unauthenticated users to /login, preserving intended destination
function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }
  return children;
}

// Guard: redirects already-authenticated users away from auth pages to dashboard
function RequireGuest({ children }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }
  return children;
}

function VerticalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { darkMode } = useSettings();

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? 'bg-slate-900' : 'bg-[#F8F9FC]'}`}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col md:ml-52 overflow-hidden">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className={`mt-14 flex-1 overflow-y-auto p-6 ${darkMode ? 'bg-slate-900' : 'bg-[#F8F9FC]'}`}>
          <Routes>
            <Route path={ROUTES.DASHBOARD}          element={<Dashboard />} />
            <Route path={ROUTES.CALENDAR}           element={<CalendarPage />} />
            <Route path={ROUTES.KANBAN}             element={<KanbanPage />} />
            <Route path={ROUTES.FILE_MANAGER}       element={<FileManagerPage />} />
            <Route path={ROUTES.PROFILE}            element={<ProfilePage />} />
            <Route path={ROUTES.ACCOUNT_SETTING}    element={<AccountSettingPage />} />
            <Route path={ROUTES.INVOICE}            element={<InvoicePage />} />
            <Route path={ROUTES.INVOICE_DETAIL}     element={<InvoiceDetailPage />} />
            <Route path={ROUTES.BILLING}            element={<BillingPage />} />
            <Route path={ROUTES.PRICING}            element={<PricingPlansPage />} />
            <Route path={ROUTES.FAQS}               element={<FAQsPage />} />
            <Route path={ROUTES.BLANK}              element={<BlankPage />} />
            <Route path={ROUTES.COMPONENTS_CARDS}   element={<CardsPage />} />
            <Route path={ROUTES.COMPONENTS_TABLE}   element={<TablePage />} />
            <Route path={ROUTES.COMPONENTS_FORMS}   element={<FormElementsPage />} />
            <Route path={ROUTES.COMPONENTS_WIDGETS} element={<WidgetsPage />} />
            <Route path={ROUTES.COMPONENTS_DOCS}    element={<DocumentationPage />} />
            {/* Any unknown protected path → dashboard */}
            <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { layout }          = useSettings();
  const { isAuthenticated } = useAuth();

  if (layout === 'horizontal') {
    return (
      <Routes>
        {/* Auth routes — guests only */}
        <Route path={ROUTES.LOGIN}    element={<RequireGuest><LoginPage /></RequireGuest>} />
        <Route path={ROUTES.REGISTER} element={<RequireGuest><RegisterPage /></RequireGuest>} />

        {/* Root → dashboard if authed, login if not */}
        <Route path={ROUTES.LANDING} element={
          isAuthenticated
            ? <Navigate to={ROUTES.DASHBOARD} replace />
            : <Navigate to={ROUTES.LOGIN}     replace />
        } />

        {/* All protected routes */}
        <Route path="/*" element={
          <RequireAuth>
            <HorizontalLayout><Dashboard /></HorizontalLayout>
          </RequireAuth>
        } />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* Auth routes — guests only; authenticated users bounce to dashboard */}
      <Route path={ROUTES.LOGIN}    element={<RequireGuest><LoginPage /></RequireGuest>} />
      <Route path={ROUTES.REGISTER} element={<RequireGuest><RegisterPage /></RequireGuest>} />

      {/* Root → dashboard if authed, login if not */}
      <Route path={ROUTES.LANDING} element={
        isAuthenticated
          ? <Navigate to={ROUTES.DASHBOARD} replace />
          : <Navigate to={ROUTES.LOGIN}     replace />
      } />

      {/* All protected routes wrapped in RequireAuth */}
      <Route path="/*" element={
        <RequireAuth>
          <VerticalLayout />
        </RequireAuth>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
