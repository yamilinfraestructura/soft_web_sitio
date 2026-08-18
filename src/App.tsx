import Navbar from './components/Navbar/Navbar';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import Home from './sections/Home/Home';
import About from './sections/About/About';
import Services from './sections/Services/Services';
import Systems from './sections/Systems/Systems';
import Methodology from './sections/Methodology/Methodology';
import Contact from './sections/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Services />
        <Systems />
        <Methodology />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
