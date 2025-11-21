// Note: Since I don't have react-icons installed in this environment, I will use text placeholders or simple SVGs if icons are not available. 
// Actually, I should check if lucide-react is available or just use simple SVGs for logos to be safe and self-contained.
// I will use simple text/SVG placeholders for now to avoid dependency issues, or just simple text with styling.

export default function Logos() {
    return (
        <div className="mt-20 text-center">
            <p className="text-slate-500 mb-8 text-lg">Join other tech leaders:</p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Spotify */}
                <div className="flex items-center gap-2 text-xl font-bold text-slate-700">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" /></svg>
                    <span>Spotify</span>
                </div>
                {/* Amazon */}
                <div className="flex items-center gap-2 text-xl font-bold text-slate-700">
                    <span className="text-2xl">amazon</span>
                </div>
                {/* Todoist */}
                <div className="flex items-center gap-2 text-xl font-bold text-slate-700">
                    <span className="text-2xl">todoist</span>
                </div>
                {/* Framer */}
                <div className="flex items-center gap-2 text-xl font-bold text-slate-700">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" /></svg>
                    <span>Framer</span>
                </div>
                {/* Splice */}
                <div className="flex items-center gap-2 text-xl font-bold text-slate-700">
                    <span className="text-2xl">splice</span>
                </div>
                {/* OpenAI */}
                <div className="flex items-center gap-2 text-xl font-bold text-slate-700">
                    <span className="text-2xl">OpenAI</span>
                </div>
            </div>
        </div>
    );
}
