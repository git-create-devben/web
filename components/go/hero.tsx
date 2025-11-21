"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Logos from "./logos";

export default function Hero() {
    return (
        <section className="relative pt-12 pb-20 px-6 overflow-hidden">
            {/* Background Scribble (Right Side) */}
            <div className="absolute top-20 right-0 -z-10 opacity-10 pointer-events-none">
                <svg width="400" height="400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 10 C 120 50, 180 50, 160 90 C 140 130, 80 130, 100 170" stroke="black" strokeWidth="5" strokeLinecap="round" />
                    <path d="M110 20 C 130 60, 190 60, 170 100 C 150 140, 90 140, 110 180" stroke="black" strokeWidth="5" strokeLinecap="round" />
                    {/* Abstract burst */}
                    <path d="M150 50 L 190 20" stroke="black" strokeWidth="3" />
                    <path d="M160 60 L 200 40" stroke="black" strokeWidth="3" />
                    <path d="M170 70 L 210 60" stroke="black" strokeWidth="3" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-lime-100 text-lime-900 px-4 py-1.5 rounded-full text-sm font-medium">
                        <span className="bg-lime-300 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide">Updates</span>
                        <span>We secured 3M Series B round</span>
                        <ArrowRight className="w-4 h-4" />
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] relative">
                        Ease your mind <br />
                        <span className="relative">
                            on business
                            {/* Scribble Underline */}
                            <svg className="absolute -bottom-2 left-0 w-full h-4 text-indigo-500 -z-10" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.00026 6.99997C58.4355 2.58586 115.239 -1.66572 171.656 2.49393C180.738 3.16354 198.695 4.62129 197.001 7.49997C195.262 10.4548 169.592 5.90929 161.501 5.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                        </span> <br />
                        operations.
                    </h1>

                    {/* Subtext */}
                    <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                        From intuitive task management to advanced data analytics, our software equips you with the tools you need to thrive in today's competitive business landscape.
                    </p>

                    {/* Social Proof */}
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-1 text-amber-400">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} className="w-5 h-5 fill-current" />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Right Content - Form Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative"
                >
                    {/* Background decorative scribble for card */}
                    <div className="absolute -bottom-10 -right-10 -z-10 w-64 h-64 text-slate-800 opacity-80">
                        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 180 C 60 160, 100 160, 140 180" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                            <path d="M30 170 C 70 150, 110 150, 150 170" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                            <path d="M40 160 C 80 140, 120 140, 160 160" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                            <path d="M50 150 C 90 130, 130 130, 170 150" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                            <path d="M60 140 C 100 120, 140 120, 180 140" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                        </svg>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 max-w-md mx-auto lg:ml-auto relative z-10">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Secure your spot now</h3>
                        <p className="text-slate-500 mb-6 text-sm">
                            Be the first to know when the product launches and other not-to-miss updates.
                        </p>

                        <form className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    className="w-full px-4 py-3 rounded-lg bg-slate-100 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-slate-900 placeholder:text-slate-400"
                                />
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="w-full px-4 py-3 rounded-lg bg-slate-100 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-slate-900 placeholder:text-slate-400"
                                />
                            </div>
                            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-indigo-200">
                                Join the Waitlist
                            </button>
                        </form>

                        <p className="text-xs text-slate-400 text-center mt-4">
                            By subscribing, you agree with our <a href="#" className="underline hover:text-slate-600">Terms of License</a>
                        </p>
                    </div>
                </motion.div>
            </div>

            <Logos />
        </section>
    );
}
