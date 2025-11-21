"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Button from "./button";
import { Play, ArrowDown } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scaleHouse = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    const title = "THE PERFECT HOME";
    const words = title.split(" ");

    return (
        <section ref={containerRef} className="relative h-[120vh] overflow-hidden">
            {/* Parallax Background */}
            <motion.div
                style={{ y: yBackground }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/images/bg-landscape.png"
                    alt="Foggy landscape"
                    fill
                    className="object-cover brightness-[0.8]"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background" />
            </motion.div>

            <div className="relative z-10 h-screen flex flex-col justify-center px-6 lg:px-12 max-w-[1600px] mx-auto">
                <div className="grid lg:grid-cols-12 gap-8 items-center">

                    {/* Typography - Left/Center */}
                    <motion.div
                        style={{ y: yText, opacity: opacityText }}
                        className="lg:col-span-7 space-y-8"
                    >
                        <div className="overflow-hidden">
                            <motion.h1
                                initial={{ y: 100, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                                className="font-serif text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-medium tracking-tighter text-white mix-blend-overlay"
                            >
                                THE<br />PERFECT<br />HOME
                                <sup className="text-4xl align-top ml-4 font-sans font-light">®</sup>
                            </motion.h1>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="flex items-center gap-6"
                        >
                            <p className="text-white/80 text-xl font-light tracking-wide border-l border-white/30 pl-6">
                                We craft custom homes<br />
                                with unique design & ergonomics.
                            </p>
                            <Button variant="primary" size="lg" className="bg-white text-black hover:bg-white/90 border-none">
                                START PROJECT
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* House Render - Right/Parallax */}
                    <div className="lg:col-span-5 relative h-[60vh] lg:h-[80vh]">
                        <motion.div
                            style={{ scale: scaleHouse }}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                            className="relative w-full h-full"
                        >
                            <Image
                                src="/images/house-luxury.png"
                                alt="Luxury House"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />

                            {/* Glassmorphism Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1, duration: 0.8 }}
                                className="absolute bottom-20 -left-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl max-w-xs"
                            >
                                <div className="flex gap-2 mb-4">
                                    {["Interior", "Design", "3D"].map((tag) => (
                                        <span key={tag} className="px-3 py-1 text-xs font-medium text-white border border-white/20 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-white text-2xl font-serif mb-2">Unique Design</h3>
                                <p className="text-white/60 text-sm">From blueprints to photorealistic renders.</p>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
            >
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <ArrowDown className="animate-bounce" size={16} />
            </motion.div>
        </section>
    );
}
