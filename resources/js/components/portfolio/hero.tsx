import { ArrowDown, Building2, Download, MapPin } from 'lucide-react';
import { BrowserFrame } from '@/components/portfolio/browser-frame';
import {
    ParticleField,
    Reveal,
    TiltCard,
    Typewriter,
} from '@/components/portfolio/motion';
import { heroStats, profile, roles } from '@/lib/portfolio-data';

function HeroVisual() {
    return (
        <div className="relative mx-auto w-full max-w-[600px]">
            <div
                className="absolute -inset-16 -z-10 rounded-full bg-cyan-500/10 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="absolute top-1/4 -right-10 -z-10 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl"
                aria-hidden="true"
            />

            <div className="pf-orbit hidden lg:block" aria-hidden="true">
                <div className="pf-ring pf-ring-a" />
                <div className="pf-ring pf-ring-b" />
                <div className="pf-ring pf-ring-c" />
            </div>

            <TiltCard className="relative z-10" strength={6}>
                <BrowserFrame
                    src="images/projects/thumbs/crm-dashboard.jpg"
                    alt="NatureTech CRM dashboard built by Shehzad Khan"
                    url="crm.naturetech.ltd/dashboard"
                    loading="eager"
                    scanline
                    imageClassName="aspect-[16/10] object-cover object-top"
                />
            </TiltCard>

            <TiltCard
                className="pf-float-slow absolute -bottom-10 -left-4 z-20 hidden w-52 sm:block lg:-left-12 lg:w-60"
                strength={12}
            >
                <BrowserFrame
                    src="images/projects/thumbs/portal-pos.jpg"
                    alt="Digitex POS sale screen"
                    url="portal.naturetech.ltd/pos"
                    imageClassName="aspect-[16/10] object-cover object-top"
                />
            </TiltCard>

            <div className="pf-float absolute -top-6 -left-3 z-20 hidden sm:block">
                <div className="pf-chip">
                    <span
                        className="pf-chip-dot"
                        style={{
                            background: '#ff2d20',
                            boxShadow: '0 0 10px #ff2d20',
                        }}
                    />
                    Laravel
                </div>
            </div>

            <div
                className="pf-float absolute top-10 -right-2 z-20 hidden md:block"
                style={{ animationDelay: '1.2s' }}
            >
                <div className="pf-chip">
                    <span
                        className="pf-chip-dot"
                        style={{
                            background: '#61dafb',
                            boxShadow: '0 0 10px #61dafb',
                        }}
                    />
                    React 19
                </div>
            </div>

            <div
                className="pf-float absolute -right-1 -bottom-4 z-30 hidden lg:block"
                style={{ animationDelay: '2s' }}
            >
                <div className="pf-chip">
                    <span
                        className="pf-chip-dot"
                        style={{
                            background: '#bef264',
                            boxShadow: '0 0 10px #bef264',
                        }}
                    />
                    6 tax integrations
                </div>
            </div>

            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 lg:hidden">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    production systems
                </div>
            </div>
        </div>
    );
}

export function Hero() {
    return (
        <section
            id="home"
            className="pf-noise relative flex min-h-screen items-center overflow-hidden pt-32 pb-24"
        >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,rgba(34,211,238,0.14),transparent_60%)]" />
            <div
                className="pf-grid-bg absolute inset-0 -z-10"
                aria-hidden="true"
            />
            <ParticleField className="-z-10 opacity-70" />
            <div
                className="absolute top-1/3 -left-40 -z-10 h-96 w-96 rounded-full bg-violet-700/10 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="absolute right-0 bottom-0 -z-10 h-96 w-96 rounded-full bg-cyan-500/8 blur-3xl"
                aria-hidden="true"
            />

            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                <div className="grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                    <div>
                        <Reveal>
                            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-lime-300/20 bg-lime-300/5 px-3.5 py-1.5">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-60" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-300" />
                                </span>
                                <span className="font-mono text-[10px] tracking-[0.18em] text-lime-200/90 uppercase">
                                    {profile.availability}
                                </span>
                            </div>
                        </Reveal>

                        <Reveal delay={80}>
                            <h1 className="font-display text-[clamp(3.4rem,9vw,6.6rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
                                <span className="block text-slate-100">
                                    {profile.firstName}
                                </span>
                                <span className="pf-text-gradient pf-text-glow block">
                                    {profile.lastName}
                                </span>
                            </h1>
                        </Reveal>

                        <Reveal delay={160}>
                            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.18em] text-cyan-200/90 uppercase">
                                <span>{profile.role}</span>
                                <span className="h-1 w-1 rounded-full bg-slate-600" />
                                <span className="text-slate-400 normal-case">
                                    <Typewriter words={roles} />
                                </span>
                            </div>
                        </Reveal>

                        <Reveal delay={240}>
                            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                                {profile.tagline}
                            </p>
                        </Reveal>

                        <Reveal delay={320}>
                            <div className="mt-9 flex flex-wrap items-center gap-3">
                                <a
                                    href="#work"
                                    className="pf-btn pf-btn-primary"
                                >
                                    Explore my work
                                    <ArrowDown className="h-4 w-4" />
                                </a>
                                <a
                                    href={profile.resume}
                                    download
                                    className="pf-btn pf-btn-ghost"
                                >
                                    <Download className="h-4 w-4" />
                                    Download CV
                                </a>
                            </div>
                        </Reveal>

                        <Reveal delay={400}>
                            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400">
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                    {profile.location}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <Building2 className="h-3.5 w-3.5 text-slate-400" />
                                    Building at {profile.currentCompany}
                                </span>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={260} className="mt-4 lg:mt-0">
                        <HeroVisual />
                    </Reveal>
                </div>

                <div className="mt-24 hidden lg:block">
                    <div className="flex items-center justify-between border-t border-white/5 pt-6">
                        <a
                            href="#about"
                            className="group inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-slate-400 uppercase transition hover:text-cyan-200"
                        >
                            <span className="grid h-8 w-5 place-items-start rounded-full border border-slate-700 p-1">
                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300" />
                            </span>
                            Scroll to explore
                        </a>
                        <div className="flex items-center gap-6 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                            {heroStats.slice(1).map((stat) => (
                                <span
                                    key={stat.label}
                                    className="hidden xl:inline"
                                >
                                    {stat.value.toLocaleString('en-US')}
                                    {stat.suffix} {stat.label}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
