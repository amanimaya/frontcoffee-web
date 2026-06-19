import HeroSection from '../../features/home/components/HeroSection';
import AboutSection from '../../features/home/components/AboutSection';
import BestSellersSection from '../../features/home/components/BestSellersSection';
import './HomePage.css';

/**
 * Home page with hero, about, and best sellers sections
 */
export default function HomePage() {
  return (
    <div className="page-enter">
      <HeroSection />
      <AboutSection />
      <BestSellersSection />
    </div>
  );
}
