import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import FriendsSection from '@/components/sections/Friends';
import Hero from '@/components/sections/Hero';
import StatsSection from '@/components/sections/State';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white font-sans">
      {/* Navbar usually sits outside main for better accessibility */}
      <Navbar />

      <main className="flex-1 flex flex-col items-center px-6 sm:px-12">
        {/* Max-width container to keep content centered and readable */}
        <div className="w-full max-w-5xl flex flex-col gap-24 py-20 sm:py-32">
          <Hero />

          {/* You can add more sections here easily */}
          <StatsSection></StatsSection>
          {/* <Projects /> */}
          <FriendsSection></FriendsSection>
        </div>
      </main>

      <Footer />
    </div>
  );
}
