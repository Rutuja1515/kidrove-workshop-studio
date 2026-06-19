export default function Details() {
    return (
    <section className="max-w-6xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 p-8 grid grid-cols-2 md:grid-cols-5 gap-6 text-center border border-slate-100">
        <div className="p-2 border-r last:border-0 border-slate-100">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Age Group</span>
            <span className="text-xl font-black text-slate-800">8–14 Years</span>
        </div>
        <div className="p-2 md:border-r last:border-0 border-slate-100">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Duration</span>
            <span className="text-xl font-black text-slate-800">4 Weeks</span>
        </div>
        <div className="p-2 border-r last:border-0 border-slate-100">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Learning Mode</span>
            <span className="text-xl font-black text-indigo-600">Online</span>
        </div>
        <div className="p-2 md:border-r last:border-0 border-slate-100">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Start Date</span>
            <span className="text-xl font-black text-slate-800">15 July 2026</span>
        </div>
        <div className="p-3 col-span-2 md:col-span-1 bg-amber-50 rounded-2xl border border-amber-100">
            <span className="block text-xs font-bold uppercase tracking-wider text-amber-700 mb-0.5">Course Fee</span>
            <span className="text-2xl font-black text-slate-900">₹2,999</span>
        </div>
        </div>
    </section>
    );
}