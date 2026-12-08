import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../resources/css/app.css';
import { About } from '@/components/portfolio/about';
import { Contact } from '@/components/portfolio/contact';
import { CursorGlow } from '@/components/portfolio/cursor-glow';
import { Experience } from '@/components/portfolio/experience';
import { Hero } from '@/components/portfolio/hero';
import { PortfolioNav } from '@/components/portfolio/portfolio-nav';
import { Stack } from '@/components/portfolio/stack';
import { Work } from '@/components/portfolio/work';

function StaticPortfolio() {
    return (
        <div className="relative min-h-screen overflow-x-clip bg-[#05060b]">
            <CursorGlow />
            <PortfolioNav />

            <main>
                <Hero />
                <About />
                <Stack />
                <Work />
                <Experience />
                <Contact />
            </main>
        </div>
    );
}

const container = document.getElementById('root');

if (container) {
    createRoot(container).render(
        <StrictMode>
            <StaticPortfolio />
        </StrictMode>,
    );
}
