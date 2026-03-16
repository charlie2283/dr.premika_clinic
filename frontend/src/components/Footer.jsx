import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, Clock, Instagram, Facebook, Youtube } from 'lucide-react';
import config from '../config';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Brand Col */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white">{config.clinic.name}</h3>
                        <p className="text-sm text-gray-400">
                            {config.clinic.short_description}
                        </p>
                        <div className="flex space-x-4 pt-2">
                            {config.social.instagram && (
                                <a href={config.social.instagram} className="text-gray-400 hover:text-white transition-colors">
                                    <Instagram size={20} />
                                </a>
                            )}
                            {config.social.facebook && (
                                <a href={config.social.facebook} className="text-gray-400 hover:text-white transition-colors">
                                    <Facebook size={20} />
                                </a>
                            )}
                            {config.social.youtube && (
                                <a href={config.social.youtube} className="text-gray-400 hover:text-white transition-colors">
                                    <Youtube size={20} />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Links Col */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
                            <li><Link to="/gallery" className="hover:text-primary transition-colors">Gallery & Results</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Col */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start">
                                <MapPin size={18} className="mt-0.5 mr-2 text-primary flex-shrink-0" />
                                <span>{config.contact.address}</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={18} className="mr-2 text-primary flex-shrink-0" />
                                <a href={`tel:${config.contact.phone}`} className="hover:text-white">{config.contact.phone_display}</a>
                            </li>
                            <li className="flex items-center">
                                <MessageSquare size={18} className="mr-2 text-primary flex-shrink-0" />
                                <a href={`https://wa.me/${config.contact.whatsapp}`} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                                    WhatsApp Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours Col */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Opening Hours</h4>
                        <ul className="space-y-2 text-sm">
                            {Object.entries(config.hours).map(([day, hours]) => (
                                <li key={day} className="flex justify-between">
                                    <span className="text-gray-400">{day}</span>
                                    <span className="font-medium text-white">{hours}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} {config.clinic.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
