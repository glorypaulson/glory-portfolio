"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter, CheckCircle } from "lucide-react";

const contactInfo = [
    { icon: Mail, label: "Email", value: "glorypaulson2001@email.com", href: "mailto:glorypaulson2001@email.com" },
    { icon: Phone, label: "Phone", value: "+91 88612 53184", href: "tel:+918861253184" },
    { icon: MapPin, label: "Location", value: "Banglore, India", href: "#" },
];


const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/glorypaulson", color: "hover:bg-slate-700" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/glorypaulson", color: "hover:bg-blue-700" },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com/glorypaulson", color: "hover:bg-sky-600" },
];


export default function ContactSection() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState<"idle" | "sent">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In production, integrate with EmailJS, Formspree, or your backend
        setStatus("sent");
        setTimeout(() => { setStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }, 4000);
    };

    return (
        <section id="contact" className="py-28 relative overflow-hidden">
            <div className="absolute left-1/2 bottom-0 w-[600px] h-64 bg-brand-600/15 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <div className="mb-16 text-center">
                    <p className="text-brand-400 font-mono text-sm mb-2 tracking-widest uppercase">Get in touch</p>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Let&apos;s Work Together</h2>
                    <p className="text-slate-400 max-w-lg mx-auto">
                        I&apos;m currently open to new opportunities. Whether you have a project in mind or just want to
                        say hi, my inbox is always open!
                    </p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8 items-start">
                    {/* Left sidebar — contact info */}
                    <div className="lg:col-span-2 space-y-5">
                        {/* Info cards */}
                        {contactInfo.map(({ icon: Icon, label, value, href }) => (
                            <a
                                key={label}
                                href={href}
                                className="flex items-center gap-4 glass border border-white/8 rounded-xl p-4 hover:border-brand-500/40 transition-all duration-300 group hover:-translate-y-1"
                            >
                                <div className="w-10 h-10 rounded-lg bg-brand-600/20 flex items-center justify-center group-hover:bg-brand-600/40 transition-colors shrink-0">
                                    <Icon size={18} className="text-brand-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">{label}</p>
                                    <p className="text-sm text-white font-medium">{value}</p>
                                </div>
                            </a>
                        ))}

                        {/* Socials */}
                        <div className="glass border border-white/8 rounded-xl p-5">
                            <p className="text-xs text-slate-500 font-medium mb-4 uppercase tracking-widest">Find me on</p>
                            <div className="flex gap-3">
                                {socials.map(({ icon: Icon, label, href, color }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className={`w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white ${color} transition-all duration-300 hover:-translate-y-1`}
                                    >
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Availability badge */}
                        <div className="glass border border-accent-500/30 rounded-xl p-4 bg-accent-500/5">
                            <div className="flex items-center gap-2 mb-1">
                                <div className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                                <p className="text-accent-400 font-semibold text-sm">Available for Work</p>
                            </div>
                            <p className="text-slate-400 text-xs leading-relaxed">
                                Currently open to full-time roles and freelance projects. Let&apos;s build something together!
                            </p>
                        </div>
                    </div>

                    {/* Right — Contact form */}
                    <div className="lg:col-span-3">
                        <div className="glass border border-white/8 rounded-2xl p-8">
                            {status === "sent" ? (
                                <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                                    <div className="w-16 h-16 rounded-full bg-accent-500/20 flex items-center justify-center">
                                        <CheckCircle size={32} className="text-accent-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                                    <p className="text-slate-400 text-sm max-w-xs">
                                        Thanks for reaching out! I&apos;ll get back to you within 24 hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        {/* Name */}
                                        <div>
                                            <label htmlFor="name" className="block text-xs text-slate-400 font-medium mb-2 uppercase tracking-wider">
                                                Full Name *
                                            </label>
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                required
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-500/60 focus:bg-white/[0.07] transition-all duration-300"
                                            />
                                        </div>
                                        {/* Email */}
                                        <div>
                                            <label htmlFor="email" className="block text-xs text-slate-400 font-medium mb-2 uppercase tracking-wider">
                                                Email *
                                            </label>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="you@email.com"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-500/60 focus:bg-white/[0.07] transition-all duration-300"
                                            />
                                        </div>
                                    </div>

                                    {/* Subject */}
                                    <div>
                                        <label htmlFor="subject" className="block text-xs text-slate-400 font-medium mb-2 uppercase tracking-wider">
                                            Subject
                                        </label>
                                        <input
                                            id="subject"
                                            name="subject"
                                            type="text"
                                            value={form.subject}
                                            onChange={handleChange}
                                            placeholder="Project collaboration, Job offer..."
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-500/60 focus:bg-white/[0.07] transition-all duration-300"
                                        />
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label htmlFor="message" className="block text-xs text-slate-400 font-medium mb-2 uppercase tracking-wider">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            rows={5}
                                            value={form.message}
                                            onChange={handleChange}
                                            placeholder="Tell me about your project or opportunity..."
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-brand-500/60 focus:bg-white/[0.07] transition-all duration-300 resize-none"
                                        />
                                    </div>

                                    {/* Submit */}
                                    <button
                                        id="send-message-btn"
                                        type="submit"
                                        className="w-full py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-brand-600/40 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                                    >
                                        <Send size={16} />
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
