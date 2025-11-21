"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Materials() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="py-20 px-6 lg:px-12 relative z-10">
            <div className="max-w-[1600px] mx-auto">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="grid lg:grid-cols-2 gap-12 items-center"
                >
                    {/* Left - Text Card */}
                    <div className="bg-[#1a1a1a] rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden border border-white/5">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

                        <div className="relative z-10 space-y-8">
                            <h2 className="font-serif text-5xl lg:text-7xl font-medium leading-[1.1]">
                                Premium<br />
                                <span className="text-accent italic">Materials</span> Only
                            </h2>
                            <p className="text-white/60 text-xl font-light leading-relaxed max-w-md">
                                We source only the finest sustainable wood, concrete, and glass. Every layer is calculated for thermal efficiency and longevity.
                            </p>

                            <div className="pt-8 border-t border-white/10">
                                <p className="text-sm text-accent uppercase tracking-widest mb-2">Verified Suppliers</p>
                                <div className="flex gap-4 opacity-50">
                                    {/* Supplier Logos Placeholders */}
                                    <div className="w-24 h-8 bg-white/20 rounded" />
                                    <div className="w-24 h-8 bg-white/20 rounded" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Material Layers */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative h-[600px] bg-[#F5F5F0] rounded-[3rem] overflow-hidden flex items-center justify-center p-12"
                    >
                        <div className="relative w-full h-full">
                            <Image
                                src="/images/materials.png"
                                alt="Material layers"
                                fill
                                className="object-contain drop-shadow-2xl"
                            />
                        </div>

                        {/* Floating Tag */}
                        <div className="absolute bottom-12 right-12 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-[200px]">
                            <p className="text-xs font-bold uppercase tracking-wider text-accent mb-1">Layer 01</p>
                            <p className="text-black font-serif text-lg">Cross-Laminated Timber</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
