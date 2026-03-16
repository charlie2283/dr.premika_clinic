import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full transform transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer">
            <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
            </div>
            <p className="text-gray-700 italic flex-grow mb-6 leading-relaxed text-lg">
                "{testimonial.text}"
            </p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                <span className="font-bold text-gray-900">{testimonial.name}</span>
                <span className="text-xs font-semibold text-primary bg-secondary px-3 py-1 rounded-full uppercase tracking-wider">{testimonial.source}</span>
            </div>
        </div>
    );
}
