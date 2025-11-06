import Hero from './components/Hero';
import Header from './components/Header';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import { heroProps, headerProps, footerProps } from './data/props';

function App() {
  return (
    <div className="App">
      <SEOHead />
      <Hero {...heroProps} />
      <Header {...headerProps} />
      <Footer {...footerProps} />
    </div>
  );
}

export default App;
