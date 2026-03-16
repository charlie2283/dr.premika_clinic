export default function TrustBadge({ stat }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-md h-full flex flex-col justify-center items-center">
            <p className="text-4xl lg:text-5xl font-extrabold text-primary mb-3">{stat.value}</p>
            <p className="text-gray-600 font-semibold uppercase tracking-wide text-sm">{stat.label}</p>
        </div>
    );
}
