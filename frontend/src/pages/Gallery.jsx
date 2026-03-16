import { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import config from '../config';

export default function Gallery() {
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Skin', 'Hair'];

    const filteredGallery = filter === 'All'
        ? config.gallery
        : config.gallery.filter(item => item.category.toLowerCase() === filter.toLowerCase());

    return (
        <div className="bg-white min-h-screen py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Real Results</h1>
                    <p className="text-xl text-gray-600 font-medium">
                        Explore our before and after transformations.
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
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

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {filteredGallery.map(item => (
                        <div key={item.id} className="bg-gray-50 rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 group">
                            <div className="p-6 pb-0">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.label}</h3>
                            </div>
                            <div className="flex flex-col md:flex-row gap-1 p-6">
                                <div className="relative flex-1 group-hover:transform group-hover:scale-[1.02] transition-transform duration-300">
                                    <img
                                        src={item.before_url}
                                        alt={`${item.label} Before`}
                                        className="w-full h-64 object-cover rounded-2xl"
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1512496015851-a1c8f430b05b?auto=format&fit=crop&q=80';
                                        }}
                                    />
                                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                                        Before
                                    </div>
                                </div>
                                <div className="relative flex-1 group-hover:transform group-hover:scale-[1.02] transition-transform duration-300">
                                    <img
                                        src={item.after_url}
                                        alt={`${item.label} After`}
                                        className="w-full h-64 object-cover rounded-2xl"
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80';
                                        }}
                                    />
                                    <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
                                        After
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredGallery.length === 0 && (
                    <div className="text-center py-20">
                        <ImageIcon className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">No images found</h3>
                        <p className="text-gray-500">Check back later for more updates.</p>
                    </div>
                )}

                <div className="mt-20 text-center">
                    <p className="text-gray-500 text-sm italic font-medium bg-gray-50 inline-block px-6 py-3 rounded-full border border-gray-200">
                        * Disclaimer: Results may vary from person to person based on individual conditions.
                    </p>
                </div>
            </div>
        </div>
    );
}
