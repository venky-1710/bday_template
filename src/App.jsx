import { Analytics } from '@vercel/analytics/react';
import ParallaxHero from './components/ParallaxHero';
import WishesSection from './components/WishesSection';
import QuoteSection from './components/QuoteSection';
// import CakeSection from './components/CakeSection';
// import FunFactsSection from './components/FunFactsSection';
// import GallerySection from './components/GallerySection';
// import CountdownSection from './components/CountdownSection';
import BackgroundMusic from './components/BackgroundMusic';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Background Music with scroll fade */}
      <BackgroundMusic />

      <main id="main-content">
        {/* Hero Section with Parallax */}
        <ParallaxHero recipientName="Supraja" />

        {/* Birthday Wishes Cards */}
        <WishesSection />

        {/* Interactive Birthday Cake */}
        {/* <CakeSection /> */}

        {/* Inspirational Quote */}
        {/* <QuoteSection /> */}

        {/* Fun Facts Carousel */}
        {/* <FunFactsSection /> */}

        {/* Celebration Gallery */}
        {/* <GallerySection /> */}

        {/* Countdown Timer */}
        {/* <CountdownSection /> */}
      </main>

      {/* Footer */}
      <Footer />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
