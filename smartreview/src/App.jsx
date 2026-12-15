import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import Landing from './pages/Landing';
import Feedback from './pages/Feedback';
import NotFound from './pages/NotFound';
import AdminGate from './components/AdminGate';

// Customers scanning a QR never download the admin code.
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const BusinessForm = lazy(() => import('./pages/admin/BusinessForm'));
const QrGenerator = lazy(() => import('./pages/admin/QrGenerator'));
const StandeePage = lazy(() => import('./pages/admin/StandeePage'));

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<Loader />}>
        <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/admin" element={<AdminGate><AdminLayout /></AdminGate>}>
              <Route index element={<Dashboard />} />
              <Route path="new" element={<BusinessForm />} />
              <Route path="edit/:slug" element={<BusinessForm />} />
              <Route path="qr" element={<QrGenerator />} />
              <Route path="qr/:slug" element={<QrGenerator />} />
            </Route>
            <Route path="/admin/standee/:slug" element={<AdminGate><StandeePage /></AdminGate>} />
            <Route path="/:slug" element={<Feedback />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </Suspense>
    </MotionConfig>
  );
}