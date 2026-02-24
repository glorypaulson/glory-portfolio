"use client";

const skills = [
    {
        category: "Frameworks & Libraries",
        items: [
            { name: "Angular", level: 85, color: "from-red-500 to-pink-500" },
            { name: "React", level: 88, color: "from-sky-400 to-blue-500" },
            { name: "Next.js", level: 75, color: "from-slate-400 to-slate-600" },
        ],
    },
    {
        category: "Languages",
        items: [
            { name: "TypeScript", level: 85, color: "from-blue-400 to-blue-600" },
            { name: "JavaScript (ES6+)", level: 90, color: "from-yellow-400 to-amber-500" },
            { name: "HTML5 & CSS3", level: 95, color: "from-orange-400 to-red-500" },
        ],
    },
    {
        category: "Styling & Design",
        items: [
            { name: "Tailwind CSS", level: 90, color: "from-teal-400 to-cyan-500" },
            { name: "SCSS/SASS", level: 80, color: "from-pink-400 to-rose-500" },
            { name: "Angular Material", level: 78, color: "from-red-400 to-pink-600" },
        ],
    },
    {
        category: "Tools & Workflow",
        items: [
            { name: "Git & GitHub", level: 85, color: "from-slate-400 to-gray-600" },
            { name: "REST APIs", level: 82, color: "from-green-400 to-emerald-600" },
            { name: "Figma", level: 70, color: "from-purple-400 to-violet-600" },
        ],
    },
];

const techIcons: Record<string, string> = {
    Angular: "⬡",
    React: "⚛",
    "Next.js": "▲",
    TypeScript: "TS",
    "JavaScript (ES6+)": "JS",
    "HTML5 & CSS3": "</>",
    "Tailwind CSS": "🌊",
    "SCSS/SASS": "Ss",
    "Angular Material": "🅼",
    "Git & GitHub": "⑂",
    "REST APIs": "⟵⟶",
    Figma: "◈",
};

export default function SkillsSection() {
    return (
        <section id="skills" className="py-28 relative overflow-hidden">
            {/* bg glow */}
            <div className="absolute left-0 top-1/3 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <div className="mb-16">
                    <p className="text-brand-400 font-mono text-sm mb-2 tracking-widest uppercase">What I work with</p>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white section-heading">Skills</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {skills.map((group) => (
                        <div
                            key={group.category}
                            className="glass border border-white/8 rounded-2xl p-6 hover:border-brand-500/30 transition-all duration-300"
                        >
                            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-5 font-mono">
                                {group.category}
                            </h3>
                            <div className="space-y-5">
                                {group.items.map((skill) => (
                                    <div key={skill.name}>
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="w-7 h-7 rounded-md bg-white/5 flex items-center justify-center text-xs font-bold text-slate-300">
                                                    {techIcons[skill.name] || "●"}
                                                </span>
                                                <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                                            </div>
                                            <span className="text-xs text-slate-500 font-mono">{skill.level}%</span>
                                        </div>
                                        {/* Progress bar */}
                                        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000`}
                                                style={{ width: `${skill.level}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom tag cloud */}
                <div className="mt-12 flex flex-wrap gap-3 justify-center">
                    {["RxJS", "NgRx", "Redux", "Context API", "Webpack", "Vite", "npm/yarn", "Axios", "Postman", "VS Code"].map(
                        (tag) => (
                            <span
                                key={tag}
                                className="px-4 py-2 glass border border-white/8 rounded-full text-sm text-slate-400 hover:text-white hover:border-brand-500/40 transition-all duration-300 cursor-default"
                            >
                                {tag}
                            </span>
                        )
                    )}
                </div>
            </div>
        </section>
    );
}
