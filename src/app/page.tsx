import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import LatestPostsSection from '../components/LatestPostsSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 xl:max-w-5xl xl:px-0 min-h-screen bg-[#141414] text-white">
      <Header />
      <div className="Header space-y-3 mt-10">
        <HeroSection />
        <AboutSection />
      </div>
      <LatestPostsSection />
      <Footer />
    </div>
  );
}
