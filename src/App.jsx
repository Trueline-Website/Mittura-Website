import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Home from "./Pages/Home.jsx";
import Footer from "./Components/Footer.jsx";
import ConstructionLoader from "./Components/ConstructionLoader.jsx";
import FloatingWhatsApp from "./Components/FloatingWhatsApp.jsx";
import { ServiceProvider } from "./context/ServiceContext.jsx";

const AboutPage = lazy(() => import("./Pages/AboutPage.jsx"));
const AboutDetailPage = lazy(() => import("./Pages/AboutDetailPage.jsx"));
const ProjectDetail = lazy(() => import("./Pages/ProjectDetail.jsx"));
const PortfolioPage = lazy(() => import("./Pages/PortfolioPage.jsx"));
const PortfolioOverviewPage = lazy(() => import("./Pages/PortfolioOverviewPage.jsx"));
const ContactPage = lazy(() => import("./Pages/ContactPage.jsx"));
const CareersPage = lazy(() => import("./Pages/CareersPage.jsx"));
const ConstructionPage = lazy(() => import("./Pages/ConstructionPage.jsx"));
const HospitalityPage = lazy(() => import("./Pages/HospitalityPage.jsx"));
const DivisionDisciplinePage = lazy(() => import("./Pages/DivisionDisciplinePage.jsx"));
const ExpertisePage = lazy(() => import("./Pages/ExpertisePage.jsx"));
const NotFound = lazy(() => import("./Pages/NotFound.jsx"));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem("mittura_intro_seen");
    } catch {
      return false;
    }
  });

  const handleLoaderComplete = () => {
    try {
      sessionStorage.setItem("mittura_intro_seen", "1");
    } catch {
      // ignore storage restrictions
    }
    setLoading(false);
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  return (
    <ServiceProvider>
      <AnimatePresence mode="wait">
        {loading && (
          <ConstructionLoader onComplete={handleLoaderComplete} />
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-white overflow-x-clip">
        <ScrollToTop />
        <Navbar />
        <main key={location.pathname} className="animate-slide-up">
          <Suspense fallback={<div className="min-h-[75vh] bg-white" />}>
            <Routes>
              <Route path="/" element={<Home isLoaded={!loading} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/about/:section" element={<AboutDetailPage />} />
              <Route path="/construction" element={<ConstructionPage />} />
              <Route
                path="/construction/:discipline"
                element={<DivisionDisciplinePage division="construction" />}
              />
              <Route path="/hospitality" element={<HospitalityPage />} />
              <Route
                path="/hospitality/:discipline"
                element={<DivisionDisciplinePage division="hospitality" />}
              />
              <Route path="/expertise" element={<ExpertisePage />} />
              <Route path="/expertise/:slug" element={<ExpertisePage />} />
              <Route path="/projects" element={<PortfolioPage initialStatus="all" />} />
              <Route
                path="/projects/ongoing"
                element={<PortfolioPage initialStatus="ongoing" />}
              />
              <Route
                path="/projects/completed"
                element={<PortfolioPage initialStatus="completed" />}
              />
              <Route
                path="/projects/upcoming"
                element={<PortfolioPage initialStatus="upcoming" />}
              />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/portfolio" element={<PortfolioOverviewPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        {!loading && <FloatingWhatsApp />}
      </div>
    </ServiceProvider>
  );
}

export default App;
