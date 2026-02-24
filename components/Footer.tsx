import { Github, Linkedin, Twitter, Heart } from "lucide-react";

const socialLinks = [
    { icon: Github, href: "https://github.com/glorypaulson", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/glorypaulson", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/glorypaulson", label: "Twitter" },
];

export default function Footer() {
    return (
        <footer className="bg-[#060818] border-t border-white/5 py-10">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <span className="font-bold text-lg gradient-text">Glory.dev</span>
                    <p className="text-slate-500 text-sm mt-1">Crafting beautiful web experiences.</p>
                </div>

                <div className="flex items-center gap-4">
                    {socialLinks.map(({ icon: Icon, href, label }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600/30 transition-all duration-300"
                        >
                            <Icon size={16} />
                        </a>
                    ))}
                </div>

                <p className="text-slate-500 text-sm flex items-center gap-1.5">
                    Made with <Heart size={14} className="text-red-400 fill-red-400" /> by Glory Paulson &copy; {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
}
