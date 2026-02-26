"use client";

import { Code2, Palette, Zap, Users } from "lucide-react";

const highlights = [
    { icon: Code2, label: "Clean Code", desc: "Readable, maintainable, well-structured code." },
    { icon: Palette, label: "Great Design", desc: "Pixel-perfect UIs with attention to detail." },
    { icon: Zap, label: "Performance", desc: "Fast, optimized apps for the best UX." },
    { icon: Users, label: "Team Player", desc: "Collaborative, communicative, and adaptable." },
];


export default function AboutSection() {
    return (
        <section id="about" className="py-28 relative overflow-hidden">
            {/* Subtle bg glow */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-brand-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <div className="mb-16">
                    <p className="text-brand-400 font-mono text-sm mb-2 tracking-widest uppercase">Get to know me</p>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white section-heading">About Me</h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left — Avatar + stats */}
                    <div className="flex flex-col items-center lg:items-start gap-8">
                        {/* Avatar */}
                        <div className="relative group">
                            <div className="absolute -inset-2 bg-gradient-to-br from-brand-600 to-accent-500 rounded-2xl blur-md opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                            <div className="relative w-64 h-64 rounded-2xl glass border border-white/10 overflow-hidden flex items-center justify-center">
                                {/* Profile initials avatar */}
                                <div className="w-full h-full bg-gradient-to-br from-brand-600/40 to-accent-500/20 flex items-center justify-center">
                                    <span className="text-7xl font-black gradient-text select-none">GP</span>
                                </div>
                            </div>
                            {/* Experience badge */}
                            <div className="absolute -bottom-4 -right-4 glass border border-white/15 rounded-xl px-4 py-3 text-center shadow-xl">
                                <p className="text-3xl font-black gradient-text">2+</p>
                                <p className="text-xs text-slate-400 font-medium">Years Exp.</p>
                            </div>
                        </div>

                        {/* Stats row */}
                        <div className="flex gap-8 mt-4">
                            {[
                                { value: "10+", label: "Projects" },
                                { value: "5+", label: "Clients" },
                                { value: "100%", label: "Dedication" },
                            ].map(({ value, label }) => (
                                <div key={label} className="text-center">
                                    <p className="text-2xl font-black gradient-text">{value}</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — Bio + highlights */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Passionate Frontend Developer based in India 🇮🇳
                        </h3>
                        <div className="space-y-4 text-slate-400 leading-relaxed mb-8">
                            <p>
                                Hi! I&apos;m <span className="text-white font-semibold">Glory Paulson</span>, a
                                frontend developer with <span className="text-brand-400 font-semibold">2 years of professional experience</span>{" "}
                                building modern web applications. I specialize in crafting clean, responsive, and
                                performant user interfaces.
                            </p>
                            <p>
                                My journey started with a deep curiosity for how the web works. Over the years, I&apos;ve
                                honed my skills in <span className="text-white font-medium">Angular</span>,{" "}
                                <span className="text-white font-medium">React</span>,{" "}
                                <span className="text-white font-medium">TypeScript</span>, and{" "}
                                <span className="text-white font-medium">Tailwind CSS</span> — building everything
                                from dashboards to e-commerce platforms.
                            </p>
                            <p>
                                When I&apos;m not coding, I&apos;m exploring new design trends, contributing to open source,
                                or learning something new to stay ahead in this fast-moving industry.
                            </p>
                        </div>

                        {/* Highlight cards */}
                        <div className="grid grid-cols-2 gap-3">
                            {highlights.map(({ icon: Icon, label, desc }) => (
                                <div
                                    key={label}
                                    className="glass border border-white/8 rounded-xl p-4 hover:border-brand-500/40 transition-all duration-300 hover:-translate-y-1 group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-brand-600/20 flex items-center justify-center mb-3 group-hover:bg-brand-600/40 transition-colors">
                                        <Icon size={16} className="text-brand-400" />
                                    </div>
                                    <p className="text-white font-semibold text-sm mb-1">{label}</p>
                                    <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
