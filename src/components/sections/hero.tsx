import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section id="home" className="relative bg-primary text-white py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4 font-headline">
          Creating Positive Change in Our Community
        </h1>
        <p className="text-xl sm:text-2xl font-light max-w-3xl mx-auto mb-8">
          We are committed to{' '}
          <strong className="font-semibold">
            Accelerating the uptake of young people&apos;s Mental Health and SRH Services
          </strong>{' '}
          in Zimbabwe and beyond.
        </p>
        <Button asChild size="lg" className="h-auto inline-flex items-center justify-center px-8 py-4 border-2 border-white text-lg font-bold rounded-xl shadow-lg text-primary bg-white hover:bg-accent hover:border-accent hover:text-white transition duration-300 transform hover:scale-105">
            <a href="#support">Join Our Mission</a>
        </Button>
        <p className="mt-4 text-sm opacity-75">
          #MufaroAssociation #MakingADifference
        </p>
      </div>
      <div className="absolute inset-0 opacity-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="dots"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
