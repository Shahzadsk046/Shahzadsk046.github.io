import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/components/portfolio/motion';

export function CursorGlow() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (prefersReducedMotion()) {
            return;
        }

        const media = window.matchMedia('(hover: hover) and (pointer: fine)');

        if (!media.matches) {
            return;
        }

        const element = ref.current;
        let frame = 0;
        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 3;
        let currentX = targetX;
        let currentY = targetY;

        const handleMove = (event: PointerEvent) => {
            targetX = event.clientX;
            targetY = event.clientY;
        };

        const tick = () => {
            currentX += (targetX - currentX) * 0.08;
            currentY += (targetY - currentY) * 0.08;

            if (element) {
                element.style.transform = `translate(${currentX - 270}px, ${currentY - 270}px)`;
            }

            frame = requestAnimationFrame(tick);
        };

        window.addEventListener('pointermove', handleMove, { passive: true });
        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', handleMove);
        };
    }, []);

    return (
        <div
            ref={ref}
            className="pf-cursor-glow hidden lg:block"
            aria-hidden="true"
        />
    );
}
