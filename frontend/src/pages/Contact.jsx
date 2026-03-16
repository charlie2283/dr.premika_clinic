import { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import config from '../config';

export default function Contact() {
    // Get today's date in YYYY-MM-DD format for the date picker minimum
    const today = new Date().toISOString().split('T')[0];

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        service: '',
        message: ''
    });

    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY';

        if (accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
            setStatus({ type: 'error', message: 'Booking is temporarily unavailable. Please contact us via WhatsApp.' });
            setIsSubmitting(false);
            return;
        }

        try {
            const currentDateTime = new Date().toLocaleString();

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    subject: `New Appointment Booking: ${formData.name}`,
                    from_name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    preferred_date: formData.date,
                    service: formData.service || "General Consultation",
                    message: formData.message || "No message provided",
                    submission_time: currentDateTime
                }),
            });

            const result = await response.json();

            if (result.success) {
                setStatus({ type: 'success', message: 'Appointment request sent successfully! We will contact you shortly to confirm.' });
                setFormData({ name: '', email: '', phone: '', date: '', service: '', message: '' });
            } else {
                console.error('Web3Forms Error:', result);
                setStatus({ type: 'error', message: 'Failed to send request. Please try again or contact us directly on WhatsApp.' });
            }
        } catch (error) {
            console.error('Submission Error:', error);
            setStatus({ type: 'error', message: 'Failed to send request. Please try again or contact us directly on WhatsApp.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="bg-gray-50 min-h-screen py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">Contact Us</h1>
                    <p className="text-xl text-gray-600 font-medium">
                        Book an appointment or visit our clinic. We're here to help you.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-2">

                    {/* Left Column: Info */}
                    <div className="lg:w-5/12 bg-primary text-white p-10 lg:p-14 rounded-[2rem] flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-64 h-64 bg-accent rounded-full opacity-50 blur-3xl"></div>

                        <div className="relative z-10 space-y-12">
                            <div>
                                <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                                <p className="text-primary-50 text-lg mb-8 opacity-90 leading-relaxed text-white/90">
                                    Prefer to speak with our team? Call us or send a quick message on WhatsApp to instantly book your slot.
                                </p>

                                <div className="space-y-8">
                                    <div className="flex items-start">
                                        <MapPin className="mr-6 mt-1 flex-shrink-0 w-8 h-8 text-secondary" />
                                        <div>
                                            <p className="font-bold text-xl mb-2">Our Clinic Location</p>
                                            <p className="text-white/80 leading-relaxed text-lg">{config.contact.address}</p>
                                            {config.contact.landmark && <p className="text-white/60 mt-1 italic">Landmark: {config.contact.landmark}</p>}
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <Phone className="mr-6 mt-1 flex-shrink-0 w-8 h-8 text-secondary" />
                                        <div>
                                            <p className="font-bold text-xl mb-2">Call Us</p>
                                            <a href={`tel:${config.contact.phone}`} className="text-white/80 hover:text-white text-lg transition-colors">{config.contact.phone_display}</a>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <MessageSquare className="mr-6 mt-1 flex-shrink-0 w-8 h-8 text-secondary" />
                                        <div>
                                            <p className="font-bold text-xl mb-2">WhatsApp</p>
                                            <a href={`https://wa.me/${config.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white text-lg transition-colors">
                                                Click here to message
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold mb-6 flex items-center mt-6 pt-6 border-t border-white/20">
                                    <Clock className="mr-3 w-6 h-6 text-secondary" /> Opening Hours
                                </h3>
                                <ul className="space-y-3">
                                    {Object.entries(config.hours).map(([day, hours]) => (
                                        <li key={day} className="flex justify-between pb-2 text-lg">
                                            <span className="text-white/80">{day}</span>
                                            <span className="font-bold">{hours}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="lg:w-7/12 p-8 lg:p-12">
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Book an Appointment</h2>

                        {status.message && (
                            <div className={`p-5 rounded-2xl mb-8 flex items-start ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                                {status.type === 'success' ? <CheckCircle2 className="w-6 h-6 mr-3 mt-0.5 flex-shrink-0" /> : <AlertCircle className="w-6 h-6 mr-3 mt-0.5 flex-shrink-0" />}
                                <p className="font-semibold text-lg">{status.message}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-900 font-medium text-lg"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-900 font-medium text-lg"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        pattern="[0-9]{10}"
                                        title="Please enter a valid 10-digit phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-900 font-medium text-lg"
                                        placeholder="10-digit number"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="date" className="block text-sm font-bold text-gray-700 mb-2">Preferred Date *</label>
                                    <input
                                        type="date"
                                        id="date"
                                        name="date"
                                        required
                                        min={today}
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-900 font-medium text-lg"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="service" className="block text-sm font-bold text-gray-700 mb-2">Service Needed</label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-900 font-medium text-lg"
                                    >
                                        <option value="">Select a service</option>
                                        {config.services.map(s => (
                                            <option key={s.id} value={s.name}>{s.name}</option>
                                        ))}
                                        <option value="Consultation">General Consultation</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Message (Optional)</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none bg-gray-50 hover:bg-white focus:bg-white text-gray-900 font-medium text-lg resize-none"
                                    placeholder="Tell us a bit about your concern..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full flex justify-center items-center py-5 px-8 rounded-2xl text-xl font-bold text-white transition-all transform hover:-translate-y-1 shadow-lg mt-4 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-accent hover:shadow-xl'
                                    }`}
                            >
                                {isSubmitting ? 'Sending Request...' : 'Book Appointment'}
                                {!isSubmitting && <Send className="ml-3 w-6 h-6" />}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Map Section */}
                {config.contact.google_maps_embed_url && (
                    <div className="mt-20 bg-white p-4 rounded-[3rem] shadow-xl border border-gray-100">
                        <iframe
                            src={config.contact.google_maps_embed_url}
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="rounded-[2.5rem]"
                            title="Clinic Location"
                        ></iframe>
                    </div>
                )}
            </div>
        </div>
    );
}
