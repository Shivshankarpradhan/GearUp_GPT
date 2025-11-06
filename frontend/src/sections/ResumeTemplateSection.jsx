export default function ResumeTemplates() {
    const templates = [
        {
            title: "Professional Classic",
            color: "bg-pink-600",
        },
        {
            title: "Modern Creative",
            color: "bg-indigo-600",
        },
        {
            title: "Minimalist",
            color: "bg-green-600",
        },
        {
            title: "Bold & Colorful",
            color: "bg-purple-600",
        },
    ];

    return (
        <div className="px-4 md:px-16 lg:px-24 xl:px-32 mt-10">
            <h1 className="text-3xl font-semibold text-center">Top Resume Templates</h1>
            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                Browse our top resume templates — designed to highlight your skills and experience professionally.
            </p>

            <div className="flex flex-wrap justify-center gap-8 mt-10">
                {templates.map((template, index) => (
                    <div
                        key={index}
                        className={`w-64 h-[400px] rounded-lg shadow-lg overflow-hidden border border-slate-700 ${template.color} flex flex-col`}
                    >
                        {/* Header */}
                        <div className="p-4 bg-white">
                            <h2 className="font-semibold text-lg text-slate-900">{template.title}</h2>
                        </div>

                        {/* Mock content */}
                        <div className="flex-1 p-4 space-y-2">
                            <div className="h-6 bg-white rounded w-3/4"></div>
                            <div className="h-4 bg-white rounded w-full"></div>
                            <div className="h-4 bg-white rounded w-5/6"></div>
                            <div className="h-4 bg-white rounded w-2/3"></div>
                            <div className="h-4 bg-white rounded w-full"></div>
                            <div className="h-4 bg-white rounded w-4/5"></div>
                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-white flex justify-center">
                            <button className="bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-700 transition">
                                Preview
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
