interface HeroProps {
    onEnrollClick: () => void;
}

export default function Hero({ onEnrollClick }: HeroProps) {
    return (
    <header className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 text-white overflow-hidden py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto relative z-10">
        <span className="inline-block bg-amber-400 text-slate-900 font-extrabold text-xs px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm mb-4">
            🤖 Kidrove Summer Camp 2026
        </span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-6">
            AI & Robotics <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Summer Workshop</span>
        </h1>
        <p className="text-lg md:text-xl text-indigo-200 font-medium max-w-2xl mx-auto mb-10">
            Empower your child to design smart programs, understand machine learning mechanics, and orchestrate interactive visual layouts.
        </p>
        <button 
            onClick={onEnrollClick}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-lg px-10 py-4 rounded-2xl shadow-xl transform transition active:scale-95"
        >
            Enroll Now
        </button>
        </div>
    </header>
    );
}