"use client";

import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

const experiences = [
    {
        id: 1,
        role: "Frontend Developer",
        company: "Tech Solutions Pvt. Ltd.",
        location: "Chennai, India",
        period: "Jan 2024 – Present",
        type: "Full-time",
        current: true,
        description:
            "Leading frontend development for enterprise-grade web applications using Angular and TypeScript. Collaborating closely with design and backend teams to deliver scalable, performant UIs.",
        achievements: [
            "Built and maintained 3+ large-scale Angular applications",
            "Reduced bundle size by 35% through lazy loading and code splitting",
            "Implemented reusable component library used across multiple projects",
            "Mentored junior developers on Angular best practices and TypeScript",
        ],
        tech: ["Angular", "TypeScript", "NgRx", "REST APIs", "SCSS"],
    },
    {
        id: 2,
        role: "Junior Frontend Developer",
        company: "Digital Craft Studio",
        location: "Remote",
        period: "Jun 2023 – Dec 2023",
        type: "Full-time",
        current: false,
        description:
            "Developed responsive web applications using React and Tailwind CSS. Worked in an agile team, participating in sprint planning, code reviews, and continuous delivery pipelines.",
        achievements: [
            "Delivered 5+ React projects from design to deployment",
            "Integrated REST APIs and built interactive dashboards",
            "Improved page load performance by 40% using React optimization techniques",
            "Managed state using Redux Toolkit and Context API",
        ],
        tech: ["React", "Tailwind CSS", "Redux", "JavaScript", "Git"],
    },
    {
        id: 3,
        role: "Frontend Intern",
        company: "StartupHub Technologies",
        location: "Hybrid",
        period: "Jan 2023 – May 2023",
        type: "Internship",
        current: false,
        description:
            "Started as an intern and quickly ramped up to contributing full features. Worked on UI components, bug fixes, and responsive design implementations.",
        achievements: [
            "Built reusable UI components using React and CSS modules",
            "Participated in code reviews and learned industry best practices",
            "Converted Figma designs to pixel-perfect responsive layouts",
        ],
        tech: ["React", "HTML/CSS", "JavaScript", "Figma"],
    },
];

export default function ExperienceSection() {
    return (
        <section id="experience" className="py-28 relative overflow-hidden">
            <div className="absolute right-0 bottom-1/4 w-80 h-80 bg-brand-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6">
                {/* Heading */}
                <div className="mb-16">
                    <p className="text-brand-400 font-mono text-sm mb-2 tracking-widest uppercase">My journey</p>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white section-heading">Experience</h2>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-600/60 via-brand-600/20 to-transparent" />

                    <div className="space-y-12">
                        {experiences.map((exp, idx) => (
                            <div
                                key={exp.id}
                                className={`relative flex gap-8 ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                    } flex-row`}
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-[10px] md:left-1/2 top-6 -translate-x-1/2 z-10">
                                    <div
                                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${exp.current
                                                ? "border-brand-500 bg-brand-600 animate-pulse-slow"
                                                : "border-slate-600 bg-[#080b1a]"
                                            }`}
                                    >
                                        <div className={`w-2 h-2 rounded-full ${exp.current ? "bg-white" : "bg-slate-500"}`} />
                                    </div>
                                </div>

                                {/* Spacer for left side */}
                                <div className="hidden md:block w-1/2" />

                                {/* Card */}
                                <div className={`w-full md:w-1/2 pl-10 md:pl-0 ${idx % 2 === 0 ? "md:pl-10" : "md:pr-10"}`}>
                                    <div className="glass border border-white/8 rounded-2xl p-6 hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1">
                                        {/* Header */}
                                        <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                                            <div>
                                                <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                                                <div className="flex items-center gap-1.5 text-brand-400 font-medium text-sm mt-0.5">
                                                    <Briefcase size={12} />
                                                    {exp.company}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-1">
                                                <span
                                                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${exp.current
                                                            ? "bg-accent-500/20 text-accent-400 border border-accent-500/30"
                                                            : "bg-white/5 text-slate-400 border border-white/10"
                                                        }`}
                                                >
                                                    {exp.current ? "● Current" : exp.type}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-3 mb-4 text-xs text-slate-500">
                                            <span className="flex items-center gap-1"><Calendar size={11} /> {exp.period}</span>
                                            <span className="flex items-center gap-1"><MapPin size={11} /> {exp.location}</span>
                                        </div>

                                        <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>

                                        {/* Achievements */}
                                        <ul className="space-y-1.5 mb-5">
                                            {exp.achievements.map((a) => (
                                                <li key={a} className="flex items-start gap-2 text-sm text-slate-300">
                                                    <CheckCircle2 size={14} className="text-accent-400 mt-0.5 shrink-0" />
                                                    {a}
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Tech tags */}
                                        <div className="flex flex-wrap gap-2">
                                            {exp.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    className="px-2.5 py-1 bg-brand-600/15 border border-brand-500/25 rounded-md text-xs text-brand-300 font-mono"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
