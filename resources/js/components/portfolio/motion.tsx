import {
    useEffect,
    useRef,
    useState,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

export function prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useInView<T extends HTMLElement>(options?: {
    threshold?: number;
    rootMargin?: string;
    once?: boolean;
}) {
    const ref = useRef<T | null>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            setInView(true);

            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];

                if (entry.isIntersecting) {
                    setInView(true);

                    if (options?.once !== false) {
                        observer.disconnect();
                    }
                } else if (options?.once === false) {
                    setInView(false);
                }
            },
            {
                threshold: options?.threshold ?? 0.15,
                rootMargin: options?.rootMargin ?? '0px 0px -70px 0px',
            },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [options?.once, options?.rootMargin, options?.threshold]);

    return { ref, inView };
}

export function Reveal({
    children,
    className,
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const { ref, inView } = useInView<HTMLDivElement>();

    return (
        <div
            ref={ref}
            className={cn('pf-reveal', inView && 'is-in', className)}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

export function TiltCard({
    children,
    className,
    strength = 7,
    glare = true,
}: {
    children: ReactNode;
    className?: string;
    strength?: number;
    glare?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);

    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        const element = ref.current;

        if (!element || prefersReducedMotion()) {
            return;
        }

        const media = window.matchMedia('(hover: hover) and (pointer: fine)');

        if (!media.matches) {
            return;
        }

        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        element.style.setProperty('--ry', `${x * strength}deg`);
        element.style.setProperty('--rx', `${-y * strength}deg`);
        element.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
        element.style.setProperty('--my', `${(y + 0.5) * 100}%`);
    };

    const handlePointerLeave = () => {
        const element = ref.current;

        if (!element) {
            return;
        }

        element.style.setProperty('--rx', '0deg');
        element.style.setProperty('--ry', '0deg');
    };

    return (
        <div
            ref={ref}
            className={cn('pf-tilt', className)}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
        >
            {glare && <div className="pf-tilt-glare" aria-hidden="true" />}
            {children}
        </div>
    );
}

export function AnimatedNumber({
    value,
    suffix = '',
    duration = 1400,
}: {
    value: number;
    suffix?: string;
    duration?: number;
}) {
    const { ref, inView } = useInView<HTMLSpanElement>();
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (!inView) {
            return;
        }

        if (prefersReducedMotion()) {
            setDisplay(value);

            return;
        }

        let frame = 0;
        const start = performance.now();

        const step = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);

            setDisplay(Math.round(value * eased));

            if (progress < 1) {
                frame = requestAnimationFrame(step);
            }
        };

        frame = requestAnimationFrame(step);

        return () => cancelAnimationFrame(frame);
    }, [inView, value, duration]);

    return (
        <span ref={ref}>
            {display.toLocaleString('en-US')}
            {suffix}
        </span>
    );
}

export function Typewriter({ words }: { words: string[] }) {
    const [index, setIndex] = useState(0);
    const [text, setText] = useState(words[0] ?? '');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        if (prefersReducedMotion()) {
            setText(words[0] ?? '');

            return;
        }

        const current = words[index % words.length];
        let timeout: number | undefined;

        if (!deleting && text === current) {
            timeout = window.setTimeout(() => setDeleting(true), 2100);
        } else if (deleting && text === '') {
            setDeleting(false);
            setIndex((value) => (value + 1) % words.length);
        } else {
            timeout = window.setTimeout(
                () => {
                    setText(
                        deleting
                            ? current.slice(0, text.length - 1)
                            : current.slice(0, text.length + 1),
                    );
                },
                deleting ? 32 : 62,
            );
        }

        return () => {
            if (timeout) {
                window.clearTimeout(timeout);
            }
        };
    }, [deleting, index, text, words]);

    return <span className="pf-caret">{text}</span>;
}

type Particle = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    hue: number;
};

export function ParticleField({ className }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) {
            return;
        }

        const context = canvas.getContext('2d');

        if (!context) {
            return;
        }

        const reduced = prefersReducedMotion();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = 0;
        let height = 0;
        let particles: Particle[] = [];
        let frame = 0;

        const build = () => {
            const bounds = canvas.getBoundingClientRect();

            width = bounds.width;
            height = bounds.height;
            canvas.width = Math.max(1, Math.round(width * dpr));
            canvas.height = Math.max(1, Math.round(height * dpr));
            context.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.min(
                64,
                Math.max(24, Math.round((width * height) / 18000)),
            );

            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.22,
                radius: Math.random() * 1.5 + 0.4,
                hue: Math.random() > 0.5 ? 190 : 268,
            }));
        };

        const draw = () => {
            context.clearRect(0, 0, width, height);

            for (const particle of particles) {
                context.beginPath();
                context.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2,
                );
                context.fillStyle = `hsla(${particle.hue}, 90%, 72%, 0.55)`;
                context.fill();
            }

            for (let i = 0; i < particles.length; i += 1) {
                for (let j = i + 1; j < particles.length; j += 1) {
                    const a = particles[i];
                    const b = particles[j];
                    const distance = Math.hypot(a.x - b.x, a.y - b.y);

                    if (distance < 120) {
                        context.beginPath();
                        context.moveTo(a.x, a.y);
                        context.lineTo(b.x, b.y);
                        context.strokeStyle = `hsla(200, 85%, 70%, ${0.12 * (1 - distance / 120)})`;
                        context.lineWidth = 0.6;
                        context.stroke();
                    }
                }
            }
        };

        const tick = () => {
            for (const particle of particles) {
                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x < -10) particle.x = width + 10;
                if (particle.x > width + 10) particle.x = -10;
                if (particle.y < -10) particle.y = height + 10;
                if (particle.y > height + 10) particle.y = -10;
            }

            draw();
            frame = requestAnimationFrame(tick);
        };

        build();

        if (reduced) {
            draw();
        } else {
            frame = requestAnimationFrame(tick);
        }

        const handleResize = () => {
            build();

            if (reduced) {
                draw();
            }
        };

        const handleVisibility = () => {
            if (document.hidden) {
                cancelAnimationFrame(frame);
            } else if (!reduced) {
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(tick);
            }
        };

        window.addEventListener('resize', handleResize);
        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('visibilitychange', handleVisibility);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={cn(
                'pointer-events-none absolute inset-0 h-full w-full',
                className,
            )}
            aria-hidden="true"
        />
    );
}
