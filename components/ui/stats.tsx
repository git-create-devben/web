"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ target }: { target: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const duration = 2000;
            const increment = target / (duration / 16);

            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    setCount(target);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(timer);
        }
    }, [isInView, target]);

    return <span ref={ref}>{count}</span>;
}

export default function Stats() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-32 px-6 lg:px-12 relative z-10 -mt-20">
            <div className="max-w-[1600px] mx-auto">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 100 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-12 lg:p-24 text-white relative overflow-hidden shadow-2xl"
                >
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                    <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
                        {/* Left - Customer Count */}
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="flex -space-x-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="w-16 h-16 rounded-full bg-white/10 border border-white/20 backdrop-blur-md" />
                                    ))}
                                </div>
                            </div>
                            <h2 className="font-serif text-7xl lg:text-9xl font-medium mb-4 tracking-tighter">
                                <Counter target={12} />
                                <span className="text-accent">m+</span>
                            </h2>
                            <p className="text-white/60 text-xl font-light tracking-wide uppercase">Happy Customers</p>
                        </div>

                        {/* Right - Message */}
                        <div className="space-y-8">
                            <h3 className="font-serif text-4xl lg:text-6xl font-medium leading-[1.1]">
                                Combining <span className="text-accent italic">Nature</span> & <br />
                                Home Comfort
                            </h3>
                            <p className="text-white/60 text-lg max-w-md font-light leading-relaxed">
                                We believe that a home should be a sanctuary. By integrating natural elements with modern ergonomics, we create spaces that breathe.
                            </p>
                            <button className="group flex items-center gap-2 text-white text-lg font-medium tracking-wide">
                                <span className="border-b border-white/30 group-hover:border-white transition-colors pb-1">LEARN MORE</span>
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
