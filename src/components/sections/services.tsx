
import { services, type Service } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const ServiceCard = ({ service }: { service: Service }) => (
  <div className="transform hover:scale-[1.02] transition duration-300 ease-in-out">
    <Card className="h-full bg-white rounded-xl shadow-lg border-l-4 border-primary">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary mb-3 font-headline">{service.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">{service.description}</p>
      </CardContent>
    </Card>
  </div>
);

export default function ServicesSection() {
    const summary = "We empower youth through advocacy, health education, psychosocial support, and edutainment, focusing on SRH, mental health, and menstrual health management.";

    return (
        <section id="services" className="bg-secondary/10 py-16 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold text-accent tracking-wide uppercase">What We Do</h2>
                    <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl font-headline">
                        Our Comprehensive Range of Services
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        {summary}
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <ServiceCard key={service.title} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
