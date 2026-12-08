import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { Reveal } from '@/components/portfolio/motion';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { education, experiences } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

export function Experience() {
    return (
        <section
            id="experience"
            className="relative overflow-hidden py-24 sm:py-32"
        >
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
                aria-hidden="true"
            />

            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                <SectionHeading
                    index="04"
                    eyebrow="Career"
                    title={
                        <>
                            Four years of{' '}
                            <span className="pf-text-gradient">
                                compounding experience
                            </span>
                            .
                        </>
                    }
                    description="From agency PHP work to owning seven enterprise products — each role added a layer of depth to how I build software."
                />

                <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
                    <div className="pf-timeline pl-2">
                        {experiences.map((job, index) => (
                            <Reveal
                                key={`${job.company}-${job.period}`}
                                delay={index * 70}
                                className="relative pb-10 pl-8 last:pb-0"
                            >
                                <span
                                    className="pf-timeline-dot"
                                    aria-hidden="true"
                                />

                                <div className="pf-panel pf-panel-hover rounded-xl p-5 sm:p-6">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-display text-lg font-semibold text-slate-100">
                                                    {job.role}
                                                </h3>
                                                {job.current && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-300/25 bg-lime-300/8 px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-lime-200 uppercase">
                                                        <span className="h-1 w-1 rounded-full bg-lime-300 shadow-[0_0_8px_#bef264]" />
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                            <p className="mt-1 flex items-center gap-1.5 text-sm text-cyan-200/80">
                                                <Briefcase className="h-3.5 w-3.5" />
                                                {job.company}
                                            </p>
                                        </div>
                                        <span className="font-mono text-[10px] tracking-[0.1em] whitespace-nowrap text-slate-400">
                                            {job.period}
                                        </span>
                                    </div>

                                    <p className="mt-4 text-xs leading-6 text-slate-400">
                                        {job.summary}
                                    </p>

                                    <ul className="mt-4 space-y-2">
                                        {job.bullets.map((bullet) => (
                                            <li
                                                key={bullet}
                                                className="flex gap-2.5 text-xs leading-6 text-slate-400"
                                            >
                                                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-600" />
                                                {bullet}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {job.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className={cn(
                                                    'pf-tag text-[9px]!',
                                                    job.current &&
                                                        'border-cyan-400/20! bg-cyan-400/5! text-cyan-200/80!',
                                                )}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
                        <Reveal>
                            <div className="pf-panel rounded-2xl p-6">
                                <div className="flex items-center gap-3">
                                    <span className="pf-icon-box h-10 w-10 rounded-lg!">
                                        <GraduationCap className="h-4.5 w-4.5" />
                                    </span>
                                    <div>
                                        <p className="font-display text-sm font-semibold text-slate-100">
                                            Education
                                        </p>
                                        <p className="font-mono text-[9px] tracking-[0.18em] text-slate-400 uppercase">
                                            Karachi, Pakistan
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 space-y-5">
                                    {education.map((item) => (
                                        <div
                                            key={item.degree}
                                            className="border-l border-white/10 pl-4"
                                        >
                                            <p className="text-sm font-medium text-slate-200">
                                                {item.degree}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                {item.school}
                                            </p>
                                            <p className="mt-1 font-mono text-[10px] text-slate-400">
                                                {item.period}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>

                        <Reveal delay={100}>
                            <div className="pf-panel rounded-2xl p-6">
                                <div className="flex items-center gap-3">
                                    <span className="pf-icon-box h-10 w-10 rounded-lg!">
                                        <MapPin className="h-4.5 w-4.5" />
                                    </span>
                                    <div>
                                        <p className="font-display text-sm font-semibold text-slate-100">
                                            Based in Karachi
                                        </p>
                                        <p className="font-mono text-[9px] tracking-[0.18em] text-slate-400 uppercase">
                                            Pakistan · UTC+5
                                        </p>
                                    </div>
                                </div>
                                <p className="mt-4 text-xs leading-6 text-slate-400">
                                    Comfortable working remote with distributed
                                    teams, and on-site with product, design and
                                    operations stakeholders.
                                </p>
                                <div className="mt-4 flex flex-wrap gap-1.5">
                                    <span className="pf-tag text-[9px]!">
                                        Remote-first
                                    </span>
                                    <span className="pf-tag text-[9px]!">
                                        English · Urdu
                                    </span>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
