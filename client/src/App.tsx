import { Route, Routes, type Location } from 'react-router-dom';
import SmoothScroll from './animations/SmoothScroll';
import PageTransition from './components/editorial/PageTransition';
import EditorialFooter from './components/layout/EditorialFooter';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import Work from './pages/Work';
import About from './pages/About';
import Contact from './pages/Contact';
import ClassicHome from './pages/classic/Home';
import ClassicWork from './pages/classic/Work';
import ClassicAbout from './pages/classic/About';
import ClassicContact from './pages/classic/Contact';
import { DesignProvider, useDesign } from './ui/DesignContext';

function AppShell() {
  const { design } = useDesign();
  const isEditorial = design === 'editorial';

  const renderRoutes = (location?: Location) => (
    <Routes location={location}>
      <Route path="/" element={isEditorial ? <Home /> : <ClassicHome />} />
      <Route path="/work" element={isEditorial ? <Work /> : <ClassicWork />} />
      <Route path="/about" element={isEditorial ? <About /> : <ClassicAbout />} />
      <Route path="/contact" element={isEditorial ? <Contact /> : <ClassicContact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );

  return (
    <div data-design={design} className="bg-background font-body-md text-on-background antialiased">
      {isEditorial ? <SmoothScroll /> : null}
      <Header />
      <main id="main" className="w-full pt-20 bg-background">
        {isEditorial ? (
          <PageTransition>{(routeLocation) => renderRoutes(routeLocation)}</PageTransition>
        ) : (
          renderRoutes()
        )}
      </main>
      {isEditorial ? <EditorialFooter /> : <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <DesignProvider>
      <AppShell />
    </DesignProvider>
  );
}
