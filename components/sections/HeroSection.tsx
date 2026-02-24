"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Github, Linkedin, Download, Sparkles } from "lucide-react";

const techBadges = ["React", "Angular", "TypeScript", "Tailwind CSS", "JavaScript"];

const roles = [
    "Frontend Developer",
    "UI/UX Enthusiast",
    "Angular Specialist",
    "React Developer",
];

export default function HeroSection() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        if (!isDeleting && displayed === currentRole) {
            timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayed === "") {
            setIsDeleting(false);
            setRoleIndex((i) => (i + 1) % roles.length);
        } else {
            const speed = isDeleting ? 50 : 90;
            timeoutRef.current = setTimeout(() => {
                setDisplayed((prev) =>
                    isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1)
                );
            }, speed);
        }
        return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
    }, [displayed, isDeleting, roleIndex]);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-[#080b1a]">
                {/* Radial glow top */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-600/20 rounded-full blur-[120px] animate-pulse-slow" />
                {/* Green accent */}
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-500/10 rounded-full blur-[100px] animate-pulse-slow" />
                {/* Grid lines */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(99,112,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,112,241,1) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
                {/* Floating particles */}
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-brand-400/40 animate-float"
                        style={{
                            left: `${10 + i * 12}%`,
                            top: `${20 + (i % 3) * 25}%`,
                            animationDelay: `${i * 0.8}s`,
                            animationDuration: `${5 + i}s`,
                        }}
                    />
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-20 grid lg:grid-cols-2 items-center gap-16">
                {/* Left */}
                <div className="text-center lg:text-left">
                    {/* Tag */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium mb-8 animate-fade-up">
                        <Sparkles size={14} className="animate-pulse" />
                        Available for new opportunities
                    </div>

                    {/* Name */}
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 animate-fade-up animate-delay-100">
                        Hi, I&apos;m{" "}
                        <span className="gradient-text block sm:inline">Glory Paulson</span>
                    </h1>

                    {/* Typewriter Role */}
                    <div className="h-12 flex items-center justify-center lg:justify-start mb-6 animate-fade-up animate-delay-200">
                        <span className="text-2xl sm:text-3xl text-slate-300 font-semibold font-mono">
                            {displayed}
                            <span className="inline-block w-0.5 h-7 bg-brand-400 ml-1 animate-pulse" />
                        </span>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10 animate-fade-up animate-delay-300">
                        I build pixel-perfect, performant web applications with modern tools.
                        Passionate about clean code, great UX, and bringing designs to life.
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-10 animate-fade-up animate-delay-400">
                        {techBadges.map((tech) => (
                            <span
                                key={tech}
                                className="px-3 py-1.5 glass border border-white/10 rounded-full text-xs font-semibold text-slate-300 hover:border-brand-500/50 hover:text-brand-300 transition-all duration-300 cursor-default"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-up animate-delay-500">
                        <a
                            href="#projects"
                            id="view-work-btn"
                            className="px-8 py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-brand-600/40 hover:-translate-y-1"
                        >
                            View My Work
                        </a>
                        <a
                            href="#contact"
                            id="hire-me-btn"
                            className="px-8 py-3.5 glass border border-white/15 hover:border-brand-500/50 text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] flex items-center gap-2"
                        >
                            <Download size={16} />
                            Download CV
                        </a>
                    </div>

                    {/* Social */}
                    <div className="flex gap-4 mt-8 justify-center lg:justify-start animate-fade-up animate-delay-700">
                        <a
                            href="https://github.com/glorypaulson"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-500/50 border border-white/10 transition-all duration-300 hover:-translate-y-1"
                        >
                            <Github size={18} />
                        </a>
                        <a
                            href="https://linkedin.com/in/glorypaulson"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-500/50 border border-white/10 transition-all duration-300 hover:-translate-y-1"
                        >
                            <Linkedin size={18} />
                        </a>
                    </div>
                </div>

                {/* Right — Code Card */}
                <div className="hidden lg:flex items-center justify-center animate-fade-up animate-delay-300">
                    <div className="relative">
                        {/* Outer glow ring */}
                        <div className="absolute -inset-4 bg-gradient-to-br from-brand-600/30 to-accent-500/20 rounded-3xl blur-2xl" />
                        {/* Code terminal card */}
                        <div className="relative glass border border-white/10 rounded-2xl p-6 w-80 font-mono text-sm shadow-2xl">
                            {/* Window dots */}
                            <div className="flex gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            </div>
                            {/* Code lines */}
                            <div className="space-y-1.5 text-xs leading-relaxed">
                                <p><span className="text-brand-400">const</span> <span className="text-emerald-400">developer</span> <span className="text-slate-400">=</span> {"{"}</p>
                                <p className="pl-4"><span className="text-sky-300">name</span><span className="text-slate-400">:</span> <span className="text-orange-300">&quot;Glory Paulson&quot;</span><span className="text-slate-400">,</span></p>
                                <p className="pl-4"><span className="text-sky-300">role</span><span className="text-slate-400">:</span> <span className="text-orange-300">&quot;Frontend Dev&quot;</span><span className="text-slate-400">,</span></p>
                                <p className="pl-4"><span className="text-sky-300">experience</span><span className="text-slate-400">:</span> <span className="text-purple-300">&quot;2 years&quot;</span><span className="text-slate-400">,</span></p>
                                <p className="pl-4"><span className="text-sky-300">skills</span><span className="text-slate-400">:</span> [</p>
                                <p className="pl-8"><span className="text-orange-300">&quot;React&quot;</span><span className="text-slate-400">,</span> <span className="text-orange-300">&quot;Angular&quot;</span><span className="text-slate-400">,</span></p>
                                <p className="pl-8"><span className="text-orange-300">&quot;TypeScript&quot;</span><span className="text-slate-400">,</span></p>
                                <p className="pl-8"><span className="text-orange-300">&quot;Tailwind CSS&quot;</span></p>
                                <p className="pl-4">]<span className="text-slate-400">,</span></p>
                                <p className="pl-4"><span className="text-sky-300">passion</span><span className="text-slate-400">:</span> <span className="text-orange-300">&quot;Building great UX&quot;</span></p>
                                <p>{"}"}</p>
                                <p className="mt-3 text-slate-500">{"// Ready to collaborate! 🚀"}</p>
                            </div>
                        </div>

                        {/* Floating badges */}
                        <div className="absolute -top-4 -right-4 px-3 py-1.5 bg-brand-600 rounded-lg text-xs font-bold text-white shadow-lg animate-float">
                            Open to work
                        </div>
                        <div className="absolute -bottom-4 -left-4 px-3 py-1.5 bg-accent-500 rounded-lg text-xs font-bold text-white shadow-lg animate-float" style={{ animationDelay: "1s" }}>
                            2 yrs exp
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <a
                href="#about"
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-brand-400 transition-colors animate-bounce"
            >
                <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
                <ArrowDown size={16} />
            </a>
        </section>
    );
}
