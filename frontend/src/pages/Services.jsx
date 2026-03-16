import { useState } from 'react';
import config from '../config';
import ServiceCard from '../components/ServiceCard';

export default function Services() {
    const [filter, setFilter] = useState('All');

    // Get unique categories
    const categories = ['All', ...new Set(config.services.map(s => s.category))];

    const filteredServices = filter === 'All'
        ? config.services
        : config.services.filter(s => s.category === filter);

    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Our Services</h1>
                    <p className="text-xl text-gray-600 font-medium">
                        Comprehensive dermatological and aesthetic treatments tailored to your unique needs.
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-20">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`px-8 py-3 rounded-full text-base font-bold tracking-wide transition-all ${filter === category
                                    ? 'bg-primary text-white shadow-xl transform scale-105'
                                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200 hover:text-primary hover:border-primary/50'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredServices.map(service => (
                        <div key={service.id} className="h-full">
                            <ServiceCard service={service} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
