import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import config from '../config';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="fixed w-full z-50 bg-white shadow-md transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-2 h-20 md:h-28">
                    <div className="flex-shrink-0 flex items-center h-full py-2">
                        <NavLink to="/" className="h-full flex items-center">
                            {config.clinic.logo_url ? (
                                <img
                                    src={config.clinic.logo_url}
                                    alt={config.clinic.name}
                                    className="h-16 md:h-24 w-auto object-contain mix-blend-multiply"
                                />
                            ) : (
                                <span className="text-xl font-bold text-primary">{config.clinic.name}</span>
                            )}
                        </NavLink>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `text-base font-medium transition-colors hover:text-primary ${isActive ? 'text-primary font-semibold' : 'text-gray-600'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <a href="/contact" className="px-5 py-2 rounded-full text-white bg-primary hover:bg-accent transition-colors font-medium">
                            Book Appointment
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-primary focus:outline-none"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-lg absolute w-full left-0 border-t border-gray-100">
                    <div className="px-4 py-2 space-y-1 sm:px-3 flex flex-col items-center">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `block px-3 py-3 w-full text-center rounded-md text-base font-medium transition-colors ${isActive ? 'text-primary bg-secondary' : 'text-gray-600 hover:text-primary hover:bg-secondary'
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <a
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="mt-4 block w-full text-center px-4 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-accent"
                        >
                            Book Appointment
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
