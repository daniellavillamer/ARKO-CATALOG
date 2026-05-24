import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useEffect, useState, Suspense, lazy } from 'react';
import { Skeleton } from './components/ui/skeleton';
import { Toaster } from './components/ui/sonner';

// ARKO Catalog & Collections Module pages
import CatalogPage from './pages/CatalogPage';
import CollectionsLandingPage from './pages/CollectionsLandingPage';
import CollectionDetailPage from './pages/CollectionDetailPage';
import ArtifactDetailPage from './pages/ArtifactDetailPage';

// Login component
import LoginRegister from './components/portal/LoginRegister';

// Curator Dashboard
import CuratorApp from './components/curator/CuratorApp';

// Staff Dashboard
import StaffApp from './components/staff/StaffApp';

// Landing Portal
import LandingPortal from './pages/LandingPortal';

const Collections = lazy(() => import('./pages/Collections'));
const ExclusiveCollections = lazy(() => import('./pages/ExclusiveCollections'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-white">
      <div className="h-[72px] border-b border-gray-200 px-4 sm:px-6 lg:px-[88px]">
        <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between">
          <Skeleton className="h-8 w-32" />
          <div className="hidden md:flex gap-8">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[88px] py-12">
        <Skeleton className="h-12 w-64 mb-6" />
        <Skeleton className="h-6 w-full max-w-2xl mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AppContent() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ email: string; role: string; name: string } | null>(null);
  const [currentPortalView, setCurrentPortalView] = useState<'login' | 'dashboard'>('login');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchButton = document.querySelector('[aria-label="Search museum collections"]') as HTMLButtonElement;
        searchButton?.click();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogin = (email: string, role: string, name: string) => {
    setUser({ email, role, name });
    setCurrentPortalView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPortalView('login');
    navigate('/register');
  };

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Navigate to="/register" replace />} />
          <Route path="/exclusive-collections" element={<ExclusiveCollections />} />

          {/* ARKO Catalog & Collections Module */}
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/collections" element={<CollectionsLandingPage />} />
          <Route path="/collections/:collectionId" element={<CollectionDetailPage />} />
          <Route path="/artifacts/:artifactId" element={<ArtifactDetailPage />} />

          {/* Login / Register */}
          <Route
            path="/register"
            element={
              currentPortalView === 'login' || !user ? (
                <LoginRegister onLogin={handleLogin} />
              ) : (
                <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8f6f3]">
                  <p className="text-lg">You are logged in. <button onClick={handleLogout} className="text-blue-600 underline">Logout</button></p>
                </div>
              )
            }
          />

          {/* Curator Dashboard */}
          <Route
            path="/curator"
            element={
              <CuratorApp
                user={user || undefined}
                onLogout={handleLogout}
              />
            }
          />

          {/* Staff Dashboard */}
          <Route
            path="/staff"
            element={
              <StaffApp
                user={user || undefined}
                onLogout={handleLogout}
              />
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}

function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) {
    return <PageLoader />;
  }

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
