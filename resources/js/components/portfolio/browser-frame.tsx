import { cn } from '@/lib/utils';

export function BrowserFrame({
    src,
    alt,
    url,
    className,
    imageClassName,
    loading = 'lazy',
    scanline = false,
}: {
    src: string;
    alt: string;
    url?: string;
    className?: string;
    imageClassName?: string;
    loading?: 'lazy' | 'eager';
    scanline?: boolean;
}) {
    return (
        <div className={cn('pf-browser', scanline && 'pf-scanline', className)}>
            <div className="pf-browser-bar" aria-hidden="true">
                <div className="flex shrink-0 gap-1.5">
                    <span className="pf-browser-dot bg-rose-400/80" />
                    <span className="pf-browser-dot bg-amber-300/80" />
                    <span className="pf-browser-dot bg-emerald-400/80" />
                </div>
                <div className="pf-browser-url">{url ?? 'localhost'}</div>
                <div className="w-8 shrink-0" aria-hidden="true" />
            </div>
            <img
                src={src}
                alt={alt}
                loading={loading}
                className={cn('block w-full', imageClassName)}
            />
        </div>
    );
}
