import Navbar from "@/components/go/navbar";
import Hero from "@/components/go/hero";

export default function Page() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Navbar />
            <main>
                <Hero />
            </main>
        </div>
    );
}
