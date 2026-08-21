import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import Home from './sections/Home/Home';
import About from './sections/About/About';
import Services from './sections/Services/Services';
import Systems from './sections/Systems/Systems';
import TechStack from './components/TechStack/TechStack';
import Methodology from './sections/Methodology/Methodology';
import Contact from './sections/Contact/Contact';
import Footer from './components/Footer/Footer';
import ServiceDetail from './sections/ServiceDetail/ServiceDetail';
import { SERVICES } from './data/services';

function App() {
  const [currentServiceSlug, setCurrentServiceSlug] = useState<string | null>(null);

  // Sincronizar con el Hash de la URL para soportar navegación directa y botón atrás del navegador
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#\/servicio\/([a-z0-9-]+)/i);
      if (match && match[1]) {
        setCurrentServiceSlug(match[1]);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentServiceSlug(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectService = (slug: string) => {
    window.location.hash = `/servicio/${slug}`;
  };

  const handleBackToHome = () => {
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Buscar si hay un servicio seleccionado
  const selectedService = currentServiceSlug
    ? SERVICES.find((s) => s.slug === currentServiceSlug)
    : null;

  return (
    <>
      <Navbar
        isDetail={Boolean(selectedService)}
        onBack={handleBackToHome}
      />

      <main>
        {selectedService ? (
          <>
            <ServiceDetail
              service={selectedService}
              onBack={handleBackToHome}
            />
            <Contact />
          </>
        ) : (
          <>
            <Home />
            <About />
            <Services onSelectService={handleSelectService} />
            <TechStack />
            <Systems />
            <Methodology />
            <Contact />
          </>
        )}
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
