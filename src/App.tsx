import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import GoogleMapStrip from "./components/GoogleMapStrip";
import ScrollToTop from "./components/ScrollToTop";
import { CmsProvider, useCms } from "./cms/CmsContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import DynamicPage from "./pages/DynamicPage";
import AdminPage from "./pages/AdminPage";

const AppShell: React.FC = () => {
  const location = useLocation();
  const { isLoadingCloud } = useCms();
  const isAdminRoute = location.pathname.startsWith("/admin");

  // Do not render public pages from seed/default data before the first
  // Supabase fetch resolves — that flash is what crawlers indexed.
  if (isLoadingCloud && !isAdminRoute) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm font-semibold text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
    );
  }

  const canonicalUrl = `https://pcfl.in${location.pathname === "/" ? "/" : location.pathname}`;

  return (
    <div className="min-h-screen font-inter">
      <Helmet>
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route
            path="/termite-control-indore"
            element={<DynamicPage fixedSlug="termite-control-indore" />}
          />
          <Route
            path="/pest-control-dewas"
            element={<DynamicPage fixedSlug="pest-control-dewas" />}
          />
          <Route
            path="/pest-control-ujjain"
            element={<DynamicPage fixedSlug="pest-control-ujjain" />}
          />
          <Route
            path="/pest-control-bhopal"
            element={<DynamicPage fixedSlug="pest-control-bhopal" />}
          />
          <Route
            path="/pest-control-vidhisha"
            element={<Navigate to="/pest-control-vidisha" replace />}
          />
          <Route path="/studio/*" element={<Navigate to="/admin" replace />} />
          <Route path="/:slug" element={<DynamicPage />} />
        </Routes>
      </AnimatePresence>
      {location.pathname !== "/contact" && <GoogleMapStrip />}
      <Footer />
      <FloatingButtons />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <CmsProvider>
        <Router>
          <ScrollToTop />
          <AppShell />
        </Router>
      </CmsProvider>
    </HelmetProvider>
  );
};

export default App;
