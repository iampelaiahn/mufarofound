import { Button } from "@/components/ui/button";

const SupportSection = () => {
  return (
    <section id="support" className="bg-primary py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-4xl font-extrabold mb-4 font-headline">
          Support Our Mission
        </h2>
        <p className="text-xl font-light max-w-3xl mx-auto mb-8">
          Every contribution helps us reach more young people with life-changing mental health and reproductive health services. Help us keep accelerating this vital work.
        </p>
        <Button asChild size="lg" className="h-auto inline-flex items-center justify-center px-10 py-4 border-4 border-accent text-xl font-bold rounded-xl shadow-xl text-primary bg-accent hover:bg-white hover:text-primary transition duration-300 transform hover:scale-105">
          <a href="mailto:mufaroassociation@gmail.com?subject=I%20Want%20to%20Support%20Mufaro%20Association">
            Donate Now
          </a>
        </Button>
        <p className="mt-6 text-sm opacity-90">
          You can also volunteer your time or resources. Contact us for partnership opportunities.
        </p>
      </div>
    </section>
  );
};

export default SupportSection;
