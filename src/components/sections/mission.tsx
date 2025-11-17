
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';

export default function MissionSection() {
    const missionSummary = "To accelerate the uptake of young people's Mental Health and SRH Services in Zimbabwe and beyond, ensuring every young person has access to essential health support.";

    return (
        <section id="mission" className="py-16 sm:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
                    <div className="lg:col-span-7">
                        <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4 font-headline">
                            Our Core Purpose
                        </h2>
                        <p className="mt-4 text-xl text-gray-600 leading-relaxed">
                            {missionSummary}
                        </p>
                        <p className="mt-6 text-xl text-gray-600 leading-relaxed">
                            At Mufaro Association, our vision is a community where every young person has access to essential health and support services. We focus on bridging the gap in Sexual and Reproductive Health (SRH) and crucial Mental Health provision, ensuring that young individuals can thrive physically and psychologically.
                        </p>
                        <blockquote className="mt-6 text-xl text-gray-700 leading-relaxed font-semibold border-l-4 border-accent pl-4 italic">
                            &quot;Mufaro&quot; means joy, and we strive to bring joy and empowerment back into the lives of the youth we serve.
                        </blockquote>
                    </div>
                    <div className="lg:col-span-5 mt-10 lg:mt-0 flex justify-center">
                        <Card className="w-full max-w-md shadow-2xl rounded-xl border-t-8 border-accent">
                            <CardHeader>
                                <div className="mb-4">
                                     <Globe className="w-12 h-12 text-primary" strokeWidth={1.5} />
                                </div>
                                <CardTitle className="text-2xl font-bold text-primary font-headline">
                                    Targeting Key Areas
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-700 mt-2">
                                    Our efforts are focused on the most critical well-being factors for youth: Mental Health access and comprehensive Sexual & Reproductive Health information.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
