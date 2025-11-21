import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    P
                </div>
                <span className="font-bold text-xl text-slate-900">Propellent</span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                <Link href="#" className="hover:text-slate-900 transition-colors">Benefits</Link>
                <Link href="#" className="hover:text-slate-900 transition-colors">Product</Link>
                <Link href="#" className="hover:text-slate-900 transition-colors">Testimonials</Link>
                <Link href="#" className="hover:text-slate-900 transition-colors">FAQs</Link>
            </div>

            <button className="border-indigo-200 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700">
                Get Template
            </button>
        </nav>
    );
}
