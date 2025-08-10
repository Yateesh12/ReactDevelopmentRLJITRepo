import './App.css'
import CarousalComponent from './components/CarousalComponent'
import FooterComponent from './components/FooterComponent'
import NavbarComponent from "./components/NavbarComponent"
import FooterContent from './components/FooterContent'
import HomeComponent from './components/HomeComponent'
import ServiceComponent from './components/ServiceComponent'
import ContactComponent from './components/ContactComponent'
import AboutComponent from './components/AboutComponent'

function App() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <NavbarComponent onNavigate={scrollToSection} />
      <CarousalComponent />
      <div id="home">
        <HomeComponent />
      </div>
      <div id="services">
        <ServiceComponent />
      </div>
      <div id="about">
        <AboutComponent />
      </div>
      <div id="contact">
        <ContactComponent />
      </div>
      <FooterContent onNavigate={scrollToSection} />
      <FooterComponent />
    </>
  )
}

export default App
