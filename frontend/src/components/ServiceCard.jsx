import { Activity, Sun, Droplets, Sparkles, Scissors, Stethoscope } from 'lucide-react';

const iconMap = {
    acne: <Activity className="w-8 h-8 text-primary" />,
    pigmentation: <Sun className="w-8 h-8 text-primary" />,
    facial: <Droplets className="w-8 h-8 text-primary" />,
    vitiligo: <Activity className="w-8 h-8 text-primary" />,
    antiaging: <Sparkles className="w-8 h-8 text-primary" />,
    removal: <Scissors className="w-8 h-8 text-primary" />,
    prp: <Droplets className="w-8 h-8 text-primary" />,
    transplant: <Scissors className="w-8 h-8 text-primary" />,
    hairloss: <Activity className="w-8 h-8 text-primary" />,
    laser: <Sparkles className="w-8 h-8 text-primary" />,
};

export default function ServiceCard({ service }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-8 border border-gray-100 flex flex-col items-start h-full group">
            <div className="bg-secondary p-4 rounded-xl mb-6 transform transition-transform group-hover:scale-110">
                {iconMap[service.icon] || <Stethoscope className="w-8 h-8 text-primary" />}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>
            <p className="text-gray-600 flex-grow leading-relaxed">{service.description}</p>
        </div>
    );
}
