"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const footerLinks = {
    company: ["About Us", "Careers", "Press", "Blog"],
    services: ["Custom Homes", "Renovations", "Interior Design", "Consultation"],
    support: ["Contact", "FAQ", "Partners", "Locations"],
};

export default function Footer() {
    return (
        <footer className="bg-[#111111] text-white py-24 px-6 lg:px-12 border-t border-white/5">
            <div className="max-w-[1600px] mx-auto">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* Brand */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-sm" />
                            <span className="text-2xl font-bold tracking-tighter">RANTY</span>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                            Crafting perfect homes with unique design & ergonomics since 2010.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link}>
                                    <Link
                                        href="#"
                                        className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                                    >
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Services</h3>
                        <ul className="space-y-2">
                            {footerLinks.services.map((link) => (
                                <li key={link}>
                                    <Link
                                        href="#"
                                        className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                                    >
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Support</h3>
                        <ul className="space-y-2">
                            {footerLinks.support.map((link) => (
                                <li key={link}>
                                    <Link
                                        href="#"
                                        className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                                    >
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-primary-foreground/70">
                        © 2024 Ranty Construction. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link
                            href="#"
                            className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="#"
                            className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                        >
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
