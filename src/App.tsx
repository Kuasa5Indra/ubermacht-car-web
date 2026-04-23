import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FindSection from './components/FindSection';
import TripleHero from './components/TripleHero';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-base-100 selection:bg-primary selection:text-white" data-theme="ubermacht">
      <Navbar />
      <main>
        <Hero />
        <FindSection />
        <TripleHero />
      </main>
      <Footer />
    </div>
  );
}

export default App;
