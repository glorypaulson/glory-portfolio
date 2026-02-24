"use client";

import { ExternalLink, Github, Star } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "ERP Dashboard",
        description:
            "A feature-rich enterprise resource planning dashboard built with Angular. Includes real-time data visualization, role-based access control, and complex form management.",
        tech: ["Angular", "TypeScript", "NgRx", "Chart.js", "SCSS"],
        github: "https://github.com/glorypaulson",
        live: "#",
        featured: true,
        gradient: "from-brand-600/30 to-purple-600/20",
        tag: "Enterprise",
        tagColor: "text-purple-400 bg-purple-500/10 border-purple-500/25",
    },
    {
        id: 2,
        title: "E-Commerce Platform",
        description:
            "A modern e-commerce web app with React. Features product search, cart management, Stripe payment integration, and a responsive design that looks great on any device.",
        tech: ["React", "TypeScript", "Tailwind CSS", "Redux", "REST API"],
        github: "https://github.com/glorypaulson",
        live: "#",
        featured: true,
        gradient: "from-sky-600/30 to-cyan-600/20",
        tag: "Full-Stack",
        tagColor: "text-sky-400 bg-sky-500/10 border-sky-500/25",
    },
    {
        id: 3,
        title: "Task Management App",
        description:
            "A collaborative task management application with drag-and-drop boards, real-time updates, team member assignment, and progress tracking analytics.",
        tech: ["React", "TypeScript", "Tailwind CSS", "Context API"],
        github: "https://github.com/glorypaulson",
        live: "#",
        featured: false,
        gradient: "from-accent-500/20 to-teal-600/20",
        tag: "SaaS",
        tagColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    },
    {
        id: 4,
        title: "Healthcare Portal",
        description:
            "A healthcare management portal built with Angular Material. Includes patient records management, appointment scheduling, and role-based dashboards for doctors and admins.",
        tech: ["Angular", "Angular Material", "TypeScript", "RxJS"],
        github: "https://github.com/glorypaulson",
        live: "#",
        featured: false,
        gradient: "from-rose-600/20 to-pink-600/20",
        tag: "Healthcare",
        tagColor: "text-rose-400 bg-rose-500/10 border-rose-500/25",
    },
    {
        id: 5,
        title: "Portfolio Website v1",
        description:
            "My first personal portfolio built with React and CSS animations. Showcases project work, skills, and a contact form — the project that started it all!",
        tech: ["React", "CSS3", "JavaScript"],
        github: "https://github.com/glorypaulson",
        live: "#",
        featured: false,
        gradient: "from-amber-600/20 to-orange-600/20",
        tag: "Personal",
        tagColor: "text-amber-400 bg-amber-500/10 border-amber-500/25",
    },
    {
        id: 6,
        title: "Weather Dashboard",
        description:
            "A beautiful weather dashboard that fetches real-time data from OpenWeather API. Features 7-day forecast, hourly charts, location search, and animated weather icons.",
        tech: ["React", "TypeScript", "Tailwind CSS", "OpenWeather API"],
        github: "https://github.com/glorypaulson",
        live: "#",
        featured: false,
        gradient: "from-indigo-600/20 to-violet-600/20",
        tag: "API",
        tagColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/25",
    },
];

export default function ProjectsSection() {
    const featured = projects.filter((p) => p.featured);
    const others = projects.filter((p) => !p.featured);

    return (
        <section id="projects" className="py-28 relative overflow-hidden">
            <div className="absolute left-1/2 top-0 w-[600px] h-48 bg-brand-600/10 rounded-full blur-[100px] -translate-x-1/2 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <div className="mb-16">
                    <p className="text-brand-400 font-mono text-sm mb-2 tracking-widest uppercase">What I&apos;ve built</p>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white section-heading">Projects</h2>
                </div>

                {/* Featured Projects */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    {featured.map((project) => (
                        <div
                            key={project.id}
                            className="relative group glass border border-white/8 rounded-2xl overflow-hidden hover:border-brand-500/40 transition-all duration-500 hover:-translate-y-2"
                        >
                            {/* Gradient top band */}
                            <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient.replace('/30', '').replace('/20', '')}`} />

                            <div className="p-7">
                                {/* Tag + Featured */}
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${project.tagColor}`}>
                                        {project.tag}
                                    </span>
                                    <span className="flex items-center gap-1 text-amber-400 text-xs font-medium">
                                        <Star size={12} className="fill-amber-400" /> Featured
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

                                {/* Tech */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2.5 py-1 bg-white/5 rounded-md text-xs text-slate-400 font-mono border border-white/8"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex gap-3">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 glass border border-white/10 rounded-lg text-sm text-slate-300 hover:text-white hover:border-white/25 transition-all duration-300"
                                    >
                                        <Github size={14} /> Code
                                    </a>
                                    <a
                                        href={project.live}
                                        className="flex items-center gap-2 px-4 py-2 bg-brand-600/80 hover:bg-brand-600 rounded-lg text-sm text-white hover:shadow-lg hover:shadow-brand-600/30 transition-all duration-300"
                                    >
                                        <ExternalLink size={14} /> Live Demo
                                    </a>
                                </div>
                            </div>

                            {/* Hover gradient overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl`} />
                        </div>
                    ))}
                </div>

                {/* Other Projects */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {others.map((project) => (
                        <div
                            key={project.id}
                            className="group glass border border-white/8 rounded-xl p-5 hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${project.tagColor}`}>
                                    {project.tag}
                                </span>
                                <div className="flex gap-2">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                                        <Github size={14} />
                                    </a>
                                    <a href={project.live} className="text-slate-500 hover:text-white transition-colors">
                                        <ExternalLink size={14} />
                                    </a>
                                </div>
                            </div>

                            <h3 className="text-base font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-3">{project.description}</p>

                            <div className="flex flex-wrap gap-1.5">
                                {project.tech.slice(0, 3).map((t) => (
                                    <span key={t} className="px-2 py-0.5 bg-white/5 rounded text-xs text-slate-500 font-mono">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* GitHub CTA */}
                <div className="text-center mt-12">
                    <a
                        href="https://github.com/glorypaulson"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 glass border border-white/10 hover:border-brand-500/40 rounded-xl text-slate-300 hover:text-white transition-all duration-300 hover:-translate-y-1 text-sm font-medium"
                    >
                        <Github size={16} />
                        View More on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
