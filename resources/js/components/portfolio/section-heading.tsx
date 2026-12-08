import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/portfolio/motion';

export function SectionHeading({
    index,
    eyebrow,
    title,
    description,
    align = 'left',
    className,
}: {
    index: string;
    eyebrow: string;
    title: ReactNode;
    description?: string;
    align?: 'left' | 'center';
    className?: string;
}) {
    return (
        <Reveal
            className={cn(
                'flex flex-col gap-5',
                align === 'center' && 'items-center text-center',
                className,
            )}
        >
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-slate-400 uppercase">
                <span className="text-cyan-300/80">{index}</span>
                <span className="h-px w-8 bg-gradient-to-r from-cyan-400/60 to-transparent" />
                <span>{eyebrow}</span>
            </div>
            <h2 className="max-w-3xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-slate-100 sm:text-5xl">
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        'max-w-2xl text-sm leading-7 text-slate-400 sm:text-base',
                        align === 'center' && 'mx-auto',
                    )}
                >
                    {description}
                </p>
            )}
        </Reveal>
    );
}
