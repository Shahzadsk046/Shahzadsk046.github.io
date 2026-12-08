import { Boxes, Gauge, ShieldCheck } from 'lucide-react';
import {
    AnimatedNumber,
    Reveal,
    TiltCard,
} from '@/components/portfolio/motion';
import { SectionHeading } from '@/components/portfolio/section-heading';
import {
    aboutParagraphs,
    heroStats,
    principles,
    profile,
} from '@/lib/portfolio-data';

const principleIcons = [Boxes, ShieldCheck, Gauge];

const profileSnippet = [
    { key: 'name', value: '"Shehzad Khan"' },
    { key: 'role', value: '"Full Stack Developer"' },
    { key: 'based_in', value: '"Karachi, PK"' },
    { key: 'experience', value: '"4+ years"' },
    { key: 'focus', value: '["ERP", "POS", "CRM", "e-invoicing"]' },
    { key: 'stack', value: '["Laravel", "React", "Next.js", "NestJS"]' },
    { key: 'status', value: '"open to select projects"' },
];

function ProfileTerminal() {
    return (
        <TiltCard className="relative" strength={6}>
            <div className="pf-panel pf-border-gradient overflow-hidden rounded-2xl">
                <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    <span className="ml-2 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        profile.json
                    </span>
                </div>

                <pre className="overflow-x-auto p-5 font-mono text-[11.5px] leading-6 sm:text-xs">
                    <code>
                        <span className="text-slate-400">{'{'}</span>
                        {profileSnippet.map((line) => (
                            <span key={line.key} className="block pl-4">
                                <span className="text-cyan-300/90">
                                    &quot;{line.key}&quot;
                                </span>
                                <span className="text-slate-400">: </span>
                                <span
                                    className={
                                        line.key === 'status'
                                            ? 'text-lime-300/90'
                                            : 'text-violet-300/90'
                                    }
                                >
                                    {line.value}
                                </span>
                                <span className="text-slate-400">,</span>
                            </span>
                        ))}
                        <span className="text-slate-400">{'}'}</span>
                    </code>
                </pre>

                <div className="flex flex-wrap items-center gap-2 border-t border-white/5 px-5 py-4">
                    <span className="pf-tag">
                        <span className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_8px_#bef264]" />
                        {profile.availability}
                    </span>
                    <span className="pf-tag">{profile.location}</span>
                </div>
            </div>
        </TiltCard>
    );
}

export function About() {
    return (
        <section id="about" className="relative overflow-hidden py-24 sm:py-32">
            <div
                className="pointer-events-none absolute top-1/4 -right-40 h-[28rem] w-[28rem] rounded-full bg-violet-700/10 blur-3xl"
                aria-hidden="true"
            />

            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                <SectionHeading
                    index="01"
                    eyebrow="About"
                    title={
                        <>
                            Engineering systems that carry{' '}
                            <span className="pf-text-gradient">
                                real money and real users
                            </span>
                            .
                        </>
                    }
                    description="I have spent the last four years deep inside business software — the kind that closes a register, files a tax invoice, runs payroll and keeps a ledger balanced."
                />

                <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
                    <div className="space-y-10">
                        <Reveal className="space-y-5">
                            {aboutParagraphs.map((paragraph) => (
                                <p
                                    key={paragraph.slice(0, 32)}
                                    className="text-sm leading-7 text-slate-400 sm:text-[15px] sm:leading-8"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </Reveal>

                        <div className="grid gap-3 sm:grid-cols-3">
                            {principles.map((principle, index) => {
                                const Icon = principleIcons[index];

                                return (
                                    <Reveal
                                        key={principle.title}
                                        delay={index * 90}
                                    >
                                        <div className="pf-panel pf-panel-hover h-full rounded-xl p-4">
                                            <span className="pf-icon-box mb-4 h-9 w-9 rounded-lg!">
                                                <Icon className="h-4 w-4" />
                                            </span>
                                            <h3 className="text-sm font-semibold text-slate-100">
                                                {principle.title}
                                            </h3>
                                            <p className="mt-2 text-xs leading-6 text-slate-400">
                                                {principle.description}
                                            </p>
                                        </div>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>

                    <Reveal delay={120} className="lg:sticky lg:top-28">
                        <ProfileTerminal />
                    </Reveal>
                </div>

                <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/5 lg:grid-cols-4">
                    {heroStats.map((stat, index) => (
                        <Reveal
                            key={stat.label}
                            delay={index * 70}
                            className="bg-[#060810] p-6 sm:p-7"
                        >
                            <p className="pf-stat-value pf-text-gradient">
                                <AnimatedNumber
                                    value={stat.value}
                                    suffix={stat.suffix}
                                />
                            </p>
                            <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                                {stat.label}
                            </p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
