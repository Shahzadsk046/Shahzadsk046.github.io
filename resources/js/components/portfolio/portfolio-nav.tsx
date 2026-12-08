import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

export function PortfolioNav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('home');
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const root = document.documentElement;
            const max = root.scrollHeight - root.clientHeight;

            setScrolled(window.scrollY > 18);
            setProgress(
                max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0,
            );
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const ids = ['home', ...navLinks.map((link) => link.id)];
        const sections = ids
            .map((id) => document.getElementById(id))
            .filter((element): element is HTMLElement => element !== null);

        if (
            sections.length === 0 ||
            typeof IntersectionObserver === 'undefined'
        ) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div
                className="pf-progress"
                style={{ width: `${progress}%` }}
                aria-hidden="true"
            />

            <header className={cn('pf-nav', scrolled && 'is-scrolled')}>
                <nav
                    className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
                    aria-label="Primary"
                >
                    <a href="#home" className="group flex items-center gap-3">
                        <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-cyan-400/25 bg-[#0a0d18]">
                            <span className="pf-text-gradient font-display text-sm font-bold">
                                SK
                            </span>
                            <span className="absolute inset-0 rounded-xl opacity-70 shadow-[0_0_22px_-6px_#22d3ee] transition group-hover:opacity-100" />
                        </span>
                        <span className="hidden flex-col leading-none sm:flex">
                            <span className="font-display text-sm font-semibold tracking-wide text-slate-100">
                                {profile.name}
                            </span>
                            <span className="mt-1 font-mono text-[9px] tracking-[0.22em] text-slate-400 uppercase">
                                {profile.role}
                            </span>
                        </span>
                    </a>

                    <div className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                className={cn(
                                    'pf-nav-link',
                                    active === link.id && 'is-active',
                                )}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-2.5">
                        <a
                            href={profile.resume}
                            download
                            className="pf-btn pf-btn-ghost hidden px-4! py-2! text-xs sm:inline-flex"
                        >
                            <Download className="h-3.5 w-3.5" />
                            Resume
                        </a>
                        <button
                            type="button"
                            onClick={() => setOpen((value) => !value)}
                            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/40 lg:hidden"
                            aria-expanded={open}
                            aria-controls="mobile-nav"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                        >
                            {open ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </button>
                    </div>
                </nav>

                <div
                    id="mobile-nav"
                    className={cn(
                        'overflow-hidden border-white/10 bg-[#05060b]/96 backdrop-blur-xl transition-all duration-300 lg:hidden',
                        open ? 'max-h-96 border-b' : 'max-h-0',
                    )}
                >
                    <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    'rounded-lg px-3 py-2.5 text-sm transition',
                                    active === link.id
                                        ? 'bg-cyan-400/10 text-cyan-200'
                                        : 'text-slate-300 hover:bg-white/5',
                                )}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href={profile.resume}
                            download
                            onClick={() => setOpen(false)}
                            className="mt-2 flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-400/5 px-3 py-2.5 text-sm text-cyan-200"
                        >
                            <Download className="h-4 w-4" />
                            Download resume
                        </a>
                    </div>
                </div>
            </header>
        </>
    );
}
