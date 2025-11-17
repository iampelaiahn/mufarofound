import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import MissionSection from '@/components/sections/mission';
import ServicesSection from '@/components/sections/services';
import SupportSection from '@/components/sections/support';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <MissionSection />
        <ServicesSection />
        <SupportSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
