import { CheckCircle } from 'lucide-react';
import config from '../config';

export default function About() {
    const { doctor, clinic } = config;

    return (
        <div className="bg-white min-h-screen">
            {/* Clinic Story Hero */}
            <section className="bg-secondary/30 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">About {clinic.name}</h1>
                    <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-medium">
                        {clinic.short_description} We are dedicated to providing the highest standard of skin and hair care.
                    </p>
                </div>
            </section>

            {/* Doctor Profile Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-5/12 relative">
                            <div className="absolute inset-0 bg-primary/10 transform -translate-x-6 translate-y-6 rounded-[2.5rem]"></div>
                            <img
                                src={doctor.photo_url}
                                alt={doctor.name}
                                className="relative rounded-[2.5rem] shadow-2xl w-full object-cover h-[600px]"
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80';
                                }}
                            />
                        </div>

                        <div className="lg:w-7/12 space-y-8">
                            <div>
                                <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3">{doctor.name}</h2>
                                <p className="text-2xl text-primary font-bold">{doctor.specialization}</p>
                                <p className="text-xl text-gray-500 font-semibold mt-1">{doctor.title}</p>
                            </div>

                            <div className="w-24 h-1.5 bg-gray-200 rounded-full"></div>

                            <div className="prose prose-lg text-gray-600 font-medium">
                                <p className="leading-relaxed">
                                    {doctor.bio}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                                <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Qualifications</h3>
                                    <ul className="space-y-4">
                                        {doctor.qualifications.map((qual, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <CheckCircle className="text-primary mr-4 mt-1 flex-shrink-0" size={24} />
                                                <span className="text-gray-800 font-semibold">{qual}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {doctor.trained_at && (
                                    <div className="bg-primary/5 p-8 rounded-3xl border border-primary/20">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Specialized Training</h3>
                                        <p className="text-primary font-bold flex items-start text-lg">
                                            <CheckCircle className="text-primary mr-4 mt-0.5 flex-shrink-0" size={24} />
                                            {doctor.trained_at}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Areas Served */}
            {config.areas_served && (
                <section className="py-24 bg-gray-50 border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h3 className="text-3xl font-extrabold text-gray-900 mb-10 tracking-tight">Serving Patients From</h3>
                        <div className="flex flex-wrap justify-center gap-4">
                            {config.areas_served.map((area, idx) => (
                                <span key={idx} className="px-8 py-4 bg-white border border-gray-200 text-gray-800 rounded-full font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1">
                                    {area}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
