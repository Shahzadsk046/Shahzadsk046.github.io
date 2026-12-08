import {
    ArrowUpRight,
    Download,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
} from 'lucide-react';
import { Reveal, ParticleField } from '@/components/portfolio/motion';
import { navLinks, profile } from '@/lib/portfolio-data';

const contactCards = [
    {
        icon: Mail,
        label: 'Email',
        value: profile.email,
        href: `mailto:${profile.email}`,
        hint: 'Best for detailed briefs',
    },
    {
        icon: Phone,
        label: 'Phone',
        value: profile.phone,
        href: `tel:${profile.phoneHref}`,
        hint: 'Mon – Sat, 10:00 – 19:00 PKT',
    },
    {
        icon: MessageCircle,
        label: 'WhatsApp',
        value: 'Chat on WhatsApp',
        href: `https://wa.me/${profile.whatsapp}`,
        hint: 'Fastest response',
    },
];

export function Contact() {
    return (
        <>
            <section
                id="contact"
                className="pf-noise relative overflow-hidden py-24 sm:py-32"
            >
                <div
                    className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_50%_110%,rgba(139,92,246,0.18),transparent_65%)]"
                    aria-hidden="true"
                />
                <ParticleField className="-z-10 opacity-40" />

                <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                    <div className="pf-border-gradient relative overflow-hidden rounded-3xl">
                        <div className="pf-panel relative overflow-hidden rounded-3xl px-6 py-14 sm:px-12 sm:py-20">
                            <div
                                className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
                                aria-hidden="true"
                            />
                            <div
                                className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl"
                                aria-hidden="true"
                            />

                            <Reveal className="relative">
                                <p className="pf-eyebrow">05 — Contact</p>
                                <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-slate-100 sm:text-6xl">
                                    Have a system that needs{' '}
                                    <span className="pf-text-gradient">
                                        building right
                                    </span>
                                    ?
                                </h2>
                                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                                    I am open to select full-time and contract
                                    work — ERP, POS, CRM, e-invoicing or a
                                    product that just needs to ship. Tell me
                                    what you are building.
                                </p>

                                <div className="mt-8 flex flex-wrap items-center gap-3">
                                    <a
                                        href={`mailto:${profile.email}?subject=Project%20enquiry`}
                                        className="pf-btn pf-btn-primary"
                                    >
                                        <Mail className="h-4 w-4" />
                                        Start a conversation
                                    </a>
                                    <a
                                        href={profile.resume}
                                        download
                                        className="pf-btn pf-btn-ghost"
                                    >
                                        <Download className="h-4 w-4" />
                                        Download resume
                                    </a>
                                </div>
                            </Reveal>

                            <div className="relative mt-12 grid gap-3 sm:grid-cols-3">
                                {contactCards.map((card, index) => (
                                    <Reveal key={card.label} delay={index * 80}>
                                        <a
                                            href={card.href}
                                            target={
                                                card.label === 'WhatsApp'
                                                    ? '_blank'
                                                    : undefined
                                            }
                                            rel={
                                                card.label === 'WhatsApp'
                                                    ? 'noopener noreferrer'
                                                    : undefined
                                            }
                                            className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-white/8 bg-white/[0.025] p-5 transition hover:border-cyan-400/25 hover:bg-cyan-400/[0.04]"
                                        >
                                            <div className="flex items-start justify-between">
                                                <span className="pf-icon-box h-9 w-9 rounded-lg!">
                                                    <card.icon className="h-4 w-4" />
                                                </span>
                                                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                                            </div>
                                            <div>
                                                <p className="font-mono text-[9px] tracking-[0.2em] text-slate-400 uppercase">
                                                    {card.label}
                                                </p>
                                                <p className="mt-1.5 truncate text-sm font-medium text-slate-200">
                                                    {card.value}
                                                </p>
                                                <p className="mt-1 text-[10px] text-slate-400">
                                                    {card.hint}
                                                </p>
                                            </div>
                                        </a>
                                    </Reveal>
                                ))}
                            </div>

                            <div className="relative mt-8 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                                <MapPin className="h-3.5 w-3.5" />
                                {profile.location} · working remotely worldwide
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="relative border-t border-white/8 py-10">
                <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-400/25 bg-[#0a0d18]">
                            <span className="pf-text-gradient font-display text-sm font-bold">
                                SK
                            </span>
                        </span>
                        <div>
                            <p className="text-sm font-semibold text-slate-200">
                                {profile.name}
                            </p>
                            <p className="font-mono text-[9px] tracking-[0.2em] text-slate-400 uppercase">
                                {profile.role}
                            </p>
                        </div>
                    </div>

                    <nav
                        className="flex flex-wrap items-center gap-x-5 gap-y-2"
                        aria-label="Footer"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                className="text-xs text-slate-400 transition hover:text-cyan-200"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <p className="font-mono text-[10px] text-slate-400">
                        © {new Date().getFullYear()} Shehzad Khan · Built with
                        Laravel, React &amp; Tailwind
                    </p>
                </div>
            </footer>
        </>
    );
}
