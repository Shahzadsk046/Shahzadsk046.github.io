import { Code2, Database, Layers, Server } from 'lucide-react';
import { Reveal } from '@/components/portfolio/motion';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { skillGroups, techMarquee } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

const groupIcons = {
    code: Code2,
    server: Server,
    database: Database,
    layers: Layers,
};

const accentStyles = {
    cyan: {
        icon: 'text-cyan-300',
        ring: 'group-hover:border-cyan-400/35',
        chip: 'group-hover:border-cyan-400/25 group-hover:text-cyan-200',
        line: 'from-cyan-400/70',
    },
    violet: {
        icon: 'text-violet-300',
        ring: 'group-hover:border-violet-400/35',
        chip: 'group-hover:border-violet-400/25 group-hover:text-violet-200',
        line: 'from-violet-400/70',
    },
    pink: {
        icon: 'text-pink-300',
        ring: 'group-hover:border-pink-400/35',
        chip: 'group-hover:border-pink-400/25 group-hover:text-pink-200',
        line: 'from-pink-400/70',
    },
    lime: {
        icon: 'text-lime-300',
        ring: 'group-hover:border-lime-400/35',
        chip: 'group-hover:border-lime-400/25 group-hover:text-lime-200',
        line: 'from-lime-400/70',
    },
};

export function Stack() {
    return (
        <section id="stack" className="relative overflow-hidden py-24 sm:py-32">
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute top-0 left-1/3 h-80 w-80 rounded-full bg-cyan-500/8 blur-3xl"
                aria-hidden="true"
            />

            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                <SectionHeading
                    index="02"
                    eyebrow="Toolkit"
                    title={
                        <>
                            A stack chosen for{' '}
                            <span className="pf-text-gradient">
                                longevity, not hype
                            </span>
                            .
                        </>
                    }
                    description="Boring where it counts, modern where it matters. These are the tools I reach for when a product has to survive its second year."
                />

                <div className="mt-16 grid gap-4 md:grid-cols-2">
                    {skillGroups.map((group, index) => {
                        const Icon =
                            groupIcons[group.icon as keyof typeof groupIcons];
                        const accent =
                            accentStyles[
                                group.accent as keyof typeof accentStyles
                            ];

                        return (
                            <Reveal key={group.title} delay={index * 80}>
                                <div
                                    className={cn(
                                        'pf-panel group relative h-full overflow-hidden rounded-2xl p-6 transition-colors duration-300 sm:p-7',
                                        accent.ring,
                                    )}
                                >
                                    <div
                                        className={cn(
                                            'absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100',
                                            accent.line,
                                        )}
                                    />

                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <span className="pf-icon-box">
                                                <Icon
                                                    className={cn(
                                                        'h-5 w-5',
                                                        accent.icon,
                                                    )}
                                                />
                                            </span>
                                            <h3 className="mt-5 font-display text-lg font-semibold text-slate-100">
                                                {group.title}
                                            </h3>
                                        </div>
                                        <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <div className="mt-5 flex flex-wrap gap-1.5">
                                        {group.items.map((item) => (
                                            <span
                                                key={item}
                                                className={cn(
                                                    'rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[10.5px] text-slate-400 transition-colors duration-300',
                                                    accent.chip,
                                                )}
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>

            <Reveal className="mt-16">
                <div className="border-y border-white/5 bg-white/[0.015] py-5">
                    <div className="pf-marquee">
                        {[0, 1].map((track) => (
                            <div
                                key={track}
                                className="pf-marquee-track"
                                aria-hidden={track === 1}
                            >
                                {techMarquee.map((tech) => (
                                    <span
                                        key={`${track}-${tech}`}
                                        className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] whitespace-nowrap text-slate-400 uppercase"
                                    >
                                        <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
