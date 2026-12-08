import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectImage } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

export function Lightbox({
    images,
    title,
    initialIndex = 0,
    onClose,
}: {
    images: ProjectImage[];
    title: string;
    initialIndex?: number;
    onClose: () => void;
}) {
    const [index, setIndex] = useState(initialIndex);
    const closeRef = useRef<HTMLButtonElement>(null);
    const total = images.length;
    const image = images[index];

    useEffect(() => {
        closeRef.current?.focus();
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previous;
        };
    }, []);

    useEffect(() => {
        const handler = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }

            if (event.key === 'ArrowRight') {
                setIndex((value) => (value + 1) % total);
            }

            if (event.key === 'ArrowLeft') {
                setIndex((value) => (value - 1 + total) % total);
            }
        };

        window.addEventListener('keydown', handler);

        return () => window.removeEventListener('keydown', handler);
    }, [onClose, total]);

    if (!image) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} — project screenshots`}
        >
            <button
                type="button"
                aria-label="Close screenshot viewer"
                className="absolute inset-0 cursor-zoom-out bg-[#02030a]/92 backdrop-blur-md"
                onClick={onClose}
            />

            <div className="pf-modal relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#070914] shadow-[0_60px_160px_-40px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="hidden h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee] sm:block" />
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-100">
                                {title}
                            </p>
                            <p className="font-mono text-[11px] text-slate-400">
                                screenshot {index + 1} / {total}
                            </p>
                        </div>
                    </div>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                        aria-label="Close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="relative min-h-0 flex-1">
                    <div className="h-full overflow-auto bg-[#02030a]">
                        <img
                            src={image.full}
                            alt={image.alt}
                            className="mx-auto block h-auto w-full max-w-[1400px]"
                        />
                    </div>

                    {total > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={() =>
                                    setIndex(
                                        (value) => (value - 1 + total) % total,
                                    )
                                }
                                className="absolute top-1/2 left-3 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-slate-200 backdrop-blur transition hover:border-cyan-400/50 hover:text-white"
                                aria-label="Previous screenshot"
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    setIndex((value) => (value + 1) % total)
                                }
                                className="absolute top-1/2 right-3 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-slate-200 backdrop-blur transition hover:border-cyan-400/50 hover:text-white"
                                aria-label="Next screenshot"
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </>
                    )}
                </div>

                {total > 1 && (
                    <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-3 py-3">
                        {images.map((item, itemIndex) => (
                            <button
                                key={item.thumb}
                                type="button"
                                onClick={() => setIndex(itemIndex)}
                                className={cn(
                                    'relative h-14 w-24 shrink-0 overflow-hidden rounded-md border transition',
                                    itemIndex === index
                                        ? 'border-cyan-400/70 opacity-100 shadow-[0_0_18px_-4px_#22d3ee]'
                                        : 'border-white/10 opacity-55 hover:opacity-90',
                                )}
                                aria-label={`View screenshot ${itemIndex + 1}`}
                                aria-current={itemIndex === index}
                            >
                                <img
                                    src={item.thumb}
                                    alt=""
                                    className="h-full w-full object-cover object-top"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
