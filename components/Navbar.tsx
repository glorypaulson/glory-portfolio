"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
            const sections = navLinks.map((l) => l.href.slice(1));
            for (const id of sections.reverse()) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActive(id);
                    break;
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-[#080b1a]/90 backdrop-blur-xl border-b border-white/5 shadow-xl"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#hero" className="font-bold text-xl tracking-tight group">
                    <span className="gradient-text">Glory</span>
                    <span className="text-white/60 group-hover:text-white transition-colors duration-300">
                        .dev
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`relative text-sm font-medium transition-colors duration-300 group ${active === link.href.slice(1)
                                    ? "text-white"
                                    : "text-slate-400 hover:text-white"
                                }`}
                        >
                            {link.label}
                            <span
                                className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-brand-500 to-accent-400 rounded-full transition-all duration-300 ${active === link.href.slice(1)
                                        ? "w-full"
                                        : "w-0 group-hover:w-full"
                                    }`}
                            />
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="px-5 py-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-brand-600/30 hover:-translate-y-0.5"
                    >
                        Hire Me
                    </a>
                </nav>

                {/* Mobile toggle */}
                <button
                    id="mobile-menu-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden absolute w-full bg-[#0d1030]/95 backdrop-blur-xl border-b border-white/5 transition-all duration-300 overflow-hidden ${isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <nav className="flex flex-col px-6 py-4 gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-slate-300 hover:text-white font-medium py-2 border-b border-white/5 last:border-0 transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-1 px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-lg text-center"
                    >
                        Hire Me
                    </a>
                </nav>
            </div>
        </header>
    );
}
