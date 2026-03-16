import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import config from '../config';
import TrustBadge from '../components/TrustBadge';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';

export default function Home() {
    const { clinic, doctor, stats, services, testimonials } = config;

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative w-full min-h-[90vh] flex items-center bg-gray-50 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={clinic.hero_image_url}
                        alt="Clinic Hero"
                        className="w-full h-full object-cover object-center"
                        onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1542884700-1d82121e780?auto=format&fit=crop&q=80';
                        }}
                    />
                    <div className="absolute inset-0 bg-white/80 sm:bg-white/60 md:bg-gradient-to-r md:from-white md:via-white/90 md:to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
                            Welcome to <span className="text-primary">{clinic.name}</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-700 mb-8 font-medium">
                            {clinic.tagline}
                        </p>
                        <p className="text-lg text-gray-600 mb-10 max-w-xl leading-relaxed">
                            {clinic.short_description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-white bg-primary hover:bg-accent hover:shadow-xl transition-all transform hover:-translate-y-1">
                                Book Appointment
                            </Link>
                            <Link to="/services" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-primary bg-secondary border border-primary/20 hover:bg-primary hover:text-white hover:shadow-xl transition-all transform hover:-translate-y-1">
                                View Services <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Bar Section */}
            <section className="py-16 bg-transparent shrink-0 relative z-20 -mt-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <TrustBadge key={idx} stat={stat} />
                    ))}
                </div>
            </section>

            {/* Services Preview Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Our Premium Services</h2>
                        <p className="text-xl text-gray-600">Discover our range of advanced treatments tailored for your skin and hair needs.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.slice(0, 4).map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                    <div className="mt-16 text-center">
                        <Link to="/services" className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold rounded-full text-white bg-gray-900 hover:bg-gray-800 hover:shadow-xl transition-all transform hover:-translate-y-1">
                            View All Services
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Preview Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative lg:pr-12">
                            <div className="absolute inset-0 bg-secondary transform -translate-x-4 translate-y-4 rounded-[2.5rem]"></div>
                            <img
                                src={doctor.photo_url}
                                alt={doctor.name}
                                className="relative rounded-[2.5rem] shadow-2xl w-full h-[600px] object-cover"
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80';
                                }}
                            />
                            <div className="absolute -bottom-8 -right-4 lg:-right-12 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 hidden md:block z-20">
                                <p className="text-primary font-extrabold text-3xl">{doctor.experience_years}+</p>
                                <p className="text-gray-800 font-bold text-lg mt-1">Years Experience</p>
                            </div>
                        </div>
                        <div className="lg:w-1/2 space-y-8 mt-12 lg:mt-0">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">Meet <span className="text-primary">{doctor.name}</span></h2>
                            <p className="text-2xl font-bold text-gray-700">{doctor.specialization}</p>
                            <div className="w-24 h-1.5 bg-primary rounded-full"></div>
                            <p className="text-xl text-gray-600 leading-relaxed font-medium">
                                {doctor.bio}
                            </p>
                            <Link to="/about" className="inline-flex items-center text-primary font-bold text-xl hover:text-accent transition-colors mt-4">
                                Read Full Profile <ArrowRight className="ml-2 w-6 h-6" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 bg-secondary/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Patient Stories</h2>
                        <p className="text-xl text-gray-600">Don't just take our word for it — hear what our patients have to say.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, idx) => (
                            <TestimonialCard key={idx} testimonial={testimonial} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-24 bg-primary relative overflow-hidden">
                {/* Dynamic decorative backdrop circles */}
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-accent rounded-full opacity-50 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-96 h-96 bg-white/20 rounded-full opacity-50 blur-3xl"></div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to Book a Consultation?</h2>
                    <p className="text-xl md:text-2xl text-white/90 mb-12 font-medium">
                        Take the first step towards healthy, glowing skin and strong hair.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                        <a
                            href={`https://wa.me/${config.contact.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold rounded-full text-primary bg-white hover:bg-gray-50 transition-colors w-full sm:w-auto shadow-2xl"
                        >
                            WhatsApp Us
                        </a>
                        <a
                            href={`tel:${config.contact.phone}`}
                            className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold rounded-full text-white bg-transparent border-2 border-white hover:bg-white/10 transition-colors w-full sm:w-auto"
                        >
                            Call {config.contact.phone_display}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
