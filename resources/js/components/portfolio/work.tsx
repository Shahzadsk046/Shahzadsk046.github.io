import { useState } from 'react';
import {
    ArrowUpRight,
    Boxes,
    Calculator,
    CheckCircle2,
    LineChart,
    Maximize2,
} from 'lucide-react';
import { BrowserFrame } from '@/components/portfolio/browser-frame';
import { Lightbox } from '@/components/portfolio/lightbox';
import { Reveal, TiltCard } from '@/components/portfolio/motion';
import { SectionHeading } from '@/components/portfolio/section-heading';
import {
    featuredProjects,
    moreProjects,
    webProjects,
    type Accent,
    type Project,
} from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

const accentStyles: Record<
    Accent,
    { text: string; dot: string; border: string; wash: string }
> = {
    cyan: {
        text: 'text-cyan-300',
        dot: '#22d3ee',
        border: 'group-hover:border-cyan-400/30',
        wash: 'bg-cyan-500/10',
    },
    violet: {
        text: 'text-violet-300',
        dot: '#a78bfa',
        border: 'group-hover:border-violet-400/30',
        wash: 'bg-violet-500/10',
    },
    pink: {
        text: 'text-pink-300',
        dot: '#f472b6',
        border: 'group-hover:border-pink-400/30',
        wash: 'bg-pink-500/10',
    },
    lime: {
        text: 'text-lime-300',
        dot: '#bef264',
        border: 'group-hover:border-lime-400/30',
        wash: 'bg-lime-500/10',
    },
};

const moreIcons = { erp: Boxes, accounting: Calculator, cashflow: LineChart };

function FeaturedProject({
    project,
    reverse,
    onOpen,
}: {
    project: Project;
    reverse: boolean;
    onOpen: (project: Project, index: number) => void;
}) {
    const [active, setActive] = useState(0);
    const accent = accentStyles[project.accent];
    const image = project.images[active] ?? project.images[0];

    return (
        <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className={cn('relative', reverse && 'lg:order-2')}>
                <div
                    className={cn(
                        'pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] blur-3xl',
                        accent.wash,
                    )}
                    aria-hidden="true"
                />

                <Reveal>
                    <TiltCard strength={4}>
                        <button
                            type="button"
                            onClick={() => onOpen(project, active)}
                            className="pf-shot group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl text-left"
                            aria-label={`View screens — ${project.name}`}
                        >
                            <BrowserFrame
                                src={image.thumb}
                                alt={image.alt}
                                url={project.url
                                    .replace('https://', '')
                                    .replace(/\/$/, '')}
                                imageClassName="aspect-[16/10] object-cover object-top"
                            />
                            <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#03040a]/0 transition-colors duration-300 group-hover:bg-[#03040a]/45">
                                <span className="flex translate-y-2 items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-white uppercase opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    <Maximize2 className="h-3 w-3" />
                                    View screens
                                </span>
                            </span>
                        </button>
                    </TiltCard>
                </Reveal>

                <Reveal delay={80}>
                    <div className="mt-3 flex gap-2">
                        {project.images.map((item, index) => (
                            <button
                                key={item.thumb}
                                type="button"
                                onClick={() => setActive(index)}
                                className={cn(
                                    'relative h-14 flex-1 overflow-hidden rounded-lg border transition sm:h-16',
                                    index === active
                                        ? 'border-cyan-400/60 shadow-[0_0_22px_-8px_#22d3ee]'
                                        : 'border-white/8 opacity-55 hover:opacity-90',
                                )}
                                aria-label={`Show screenshot ${index + 1} of ${project.name}`}
                                aria-pressed={index === active}
                            >
                                <img
                                    src={item.thumb}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full object-cover object-top"
                                />
                            </button>
                        ))}
                    </div>
                </Reveal>
            </div>

            <Reveal delay={120}>
                <div>
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.26em] text-slate-400 uppercase">
                        <span className={accent.text}>{project.index}</span>
                        <span className="h-px w-8 bg-gradient-to-r from-white/25 to-transparent" />
                        <span>{project.year}</span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-slate-100 sm:text-4xl">
                        {project.name}
                    </h3>
                    <p className={cn('mt-2 text-sm font-medium', accent.text)}>
                        {project.category}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-slate-400">
                        {project.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-2">
                        {project.metrics.map((metric) => (
                            <div
                                key={metric.label}
                                className="rounded-lg border border-white/6 bg-white/[0.025] px-3 py-2.5"
                            >
                                <p className="font-display text-lg font-semibold text-slate-100">
                                    {metric.value}
                                </p>
                                <p className="mt-0.5 font-mono text-[9px] tracking-[0.12em] text-slate-400 uppercase">
                                    {metric.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    <ul className="mt-6 space-y-2.5">
                        {project.highlights.map((highlight) => (
                            <li
                                key={highlight}
                                className="flex gap-2.5 text-xs leading-6 text-slate-400"
                            >
                                <CheckCircle2
                                    className={cn(
                                        'mt-1 h-3.5 w-3.5 shrink-0',
                                        accent.text,
                                    )}
                                    aria-hidden="true"
                                />
                                <span>{highlight}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                            <span key={tech} className="pf-tag">
                                {tech}
                            </span>
                        ))}
                    </div>

                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-white"
                    >
                        <span className="border-b border-transparent pb-0.5 transition group-hover:border-cyan-400/50">
                            Visit live product
                        </span>
                        <ArrowUpRight
                            className={cn(
                                'h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                                accent.text,
                            )}
                        />
                    </a>
                </div>
            </Reveal>
        </article>
    );
}

export function Work() {
    const [lightbox, setLightbox] = useState<{
        project: Project;
        index: number;
    } | null>(null);

    return (
        <section id="work" className="relative overflow-hidden py-24 sm:py-32">
            <div
                className="pointer-events-none absolute top-1/3 -left-40 h-[30rem] w-[30rem] rounded-full bg-cyan-600/8 blur-3xl"
                aria-hidden="true"
            />

            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                <SectionHeading
                    index="03"
                    eyebrow="Selected work"
                    title={
                        <>
                            Products in production,{' '}
                            <span className="pf-text-gradient">
                                not prototypes
                            </span>
                            .
                        </>
                    }
                    description="Six platforms I designed and built end to end — multi-tenant SaaS, POS terminals, CRM, accounting and corporate web. Every screenshot below is a live system."
                />

                <div className="mt-20 space-y-24 sm:space-y-32">
                    {featuredProjects.map((project, index) => (
                        <FeaturedProject
                            key={project.id}
                            project={project}
                            reverse={index % 2 === 1}
                            onOpen={(item, imageIndex) =>
                                setLightbox({
                                    project: item,
                                    index: imageIndex,
                                })
                            }
                        />
                    ))}
                </div>

                <div className="mt-28">
                    <Reveal>
                        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/8 pt-10">
                            <div>
                                <p className="pf-eyebrow">Websites</p>
                                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-slate-100 sm:text-3xl">
                                    Brand and corporate sites
                                </h3>
                            </div>
                            <p className="max-w-sm text-xs leading-6 text-slate-400">
                                Responsive, fast and content-led websites
                                shipped for companies and agencies.
                            </p>
                        </div>
                    </Reveal>

                    <div className="mt-8 grid gap-5 md:grid-cols-3">
                        {webProjects.map((project, index) => {
                            const accent = accentStyles[project.accent];

                            return (
                                <Reveal key={project.name} delay={index * 90}>
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={cn(
                                            'pf-panel group block h-full overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/20',
                                            accent.border,
                                        )}
                                    >
                                        <div className="pf-shot relative m-2 overflow-hidden rounded-lg">
                                            <BrowserFrame
                                                src={project.image.thumb}
                                                alt={project.image.alt}
                                                url={project.url
                                                    .replace('https://', '')
                                                    .replace(/\/$/, '')}
                                                imageClassName="aspect-[16/10] object-cover object-top"
                                            />
                                        </div>

                                        <div className="p-5 pt-3">
                                            <div className="flex items-center justify-between gap-3">
                                                <h4 className="font-display text-lg font-semibold text-slate-100">
                                                    {project.name}
                                                </h4>
                                                <ArrowUpRight
                                                    className={cn(
                                                        'h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                                                        accent.text,
                                                    )}
                                                />
                                            </div>
                                            <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                                                {project.category}
                                            </p>
                                            <p className="mt-3 text-xs leading-6 text-slate-400">
                                                {project.description}
                                            </p>
                                            <div className="mt-4 flex flex-wrap gap-1.5">
                                                {project.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="pf-tag text-[9px]!"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </a>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-24">
                    <Reveal>
                        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/8 pt-10">
                            <div>
                                <p className="pf-eyebrow">Also shipped</p>
                                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-slate-100 sm:text-3xl">
                                    More enterprise builds
                                </h3>
                            </div>
                            <p className="max-w-sm text-xs leading-6 text-slate-400">
                                Internal platforms covered in the resume — ERP,
                                accounting and cash-flow systems.
                            </p>
                        </div>
                    </Reveal>

                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {moreProjects.map((project, index) => {
                            const Icon = moreIcons[project.icon];
                            const accent = accentStyles[project.accent];

                            return (
                                <Reveal key={project.name} delay={index * 90}>
                                    <div className="pf-panel pf-panel-hover group h-full rounded-2xl p-6">
                                        <div className="flex items-start justify-between">
                                            <span className="pf-icon-box h-10 w-10 rounded-lg!">
                                                <Icon
                                                    className={cn(
                                                        'h-4.5 w-4.5',
                                                        accent.text,
                                                    )}
                                                />
                                            </span>
                                            <span className="font-mono text-[10px] text-slate-400">
                                                0{index + 4}
                                            </span>
                                        </div>

                                        <h4 className="mt-5 font-display text-lg font-semibold text-slate-100">
                                            {project.name}
                                        </h4>
                                        <p className="mt-2 text-xs leading-6 text-slate-400">
                                            {project.description}
                                        </p>

                                        <ul className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
                                            {project.metrics.map((metric) => (
                                                <li
                                                    key={metric}
                                                    className="flex items-center gap-2 font-mono text-[10px] text-slate-400"
                                                >
                                                    <span
                                                        className="h-1 w-1 rounded-full"
                                                        style={{
                                                            background:
                                                                accent.dot,
                                                            boxShadow: `0 0 8px ${accent.dot}`,
                                                        }}
                                                    />
                                                    {metric}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-4 flex flex-wrap gap-1.5">
                                            {project.stack.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="pf-tag text-[9px]!"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>

            {lightbox && (
                <Lightbox
                    images={lightbox.project.images}
                    title={lightbox.project.name}
                    initialIndex={lightbox.index}
                    onClose={() => setLightbox(null)}
                />
            )}
        </section>
    );
}
