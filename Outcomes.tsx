export default function Outcomes() {
    return (
    <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-black text-center text-slate-900 tracking-tight mb-4">What Your Child Will Gain</h2>
        <p className="text-center text-slate-500 max-w-lg mx-auto mb-12">Our multi-tiered program balances theoretical interactive modules with comprehensive real-world execution components.</p>
        
        <div className="grid md:grid-cols-1 gap-4">
        {[
            "Master essential fundamentals of Artificial Intelligence & Machine Learning architectures.",
            "Formulate visual algorithms using drag-and-drop simulated robotic automation blocks.",
            "Enhance critical cognitive logic pathways and system engineering troubleshooting skills.",
            "Design, optimize, and document custom structured interactive automation parameters.",
            "Build and present a complete digital Capstone Project graduation framework."
        ].map((item, index) => (
            <div key={index} className="flex items-center space-x-4 bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-sm">✓</div>
            <p className="font-semibold text-slate-700">{item}</p>
            </div>
        ))}
        </div>
    </section>
    );
}