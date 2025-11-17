import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/contact-form";

const contactDetails = [
  {
    icon: <MapPin className="h-8 w-8 text-accent" />,
    title: "Head Office",
    content: "Number 38, 5th Avenue, Harare National, Harare, Zimbabwe",
  },
  {
    icon: <Mail className="h-8 w-8 text-accent" />,
    title: "Email Us",
    content: <a href="mailto:mufaroassociation@gmail.com" className="text-primary hover:underline break-words">mufaroassociation@gmail.com</a>,
  },
  {
    icon: <Phone className="h-8 w-8 text-accent" />,
    title: "Call Us",
    content: (
        <>
            <a href="tel:+263772861261" className="block hover:underline">+263 772 861 261</a>
            <a href="tel:+263775990749" className="block hover:underline">+263 775 990 749</a>
        </>
    ),
  }
]

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl font-headline">
            Get In Touch
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            We&apos;d love to hear from you. Reach out to collaborate, volunteer, or learn more about our impact.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {contactDetails.map((detail) => (
                <Card key={detail.title} className="bg-card rounded-xl shadow-md border-t-4 border-secondary flex flex-col items-center p-6">
                    <div className="mb-4">{detail.icon}</div>
                    <CardHeader className="p-0">
                        <CardTitle className="text-xl font-bold text-primary mb-2 font-headline">{detail.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 text-gray-700">
                        {detail.content}
                    </CardContent>
                </Card>
            ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16">
            <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
