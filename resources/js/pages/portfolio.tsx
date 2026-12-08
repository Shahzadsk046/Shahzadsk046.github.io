import { useEffect } from 'react';
import { Head } from '@inertiajs/react';
import { About } from '@/components/portfolio/about';
import { Contact } from '@/components/portfolio/contact';
import { CursorGlow } from '@/components/portfolio/cursor-glow';
import { Experience } from '@/components/portfolio/experience';
import { Hero } from '@/components/portfolio/hero';
import { PortfolioNav } from '@/components/portfolio/portfolio-nav';
import { Stack } from '@/components/portfolio/stack';
import { Work } from '@/components/portfolio/work';

export default function Portfolio() {
    useEffect(() => {
        document.body.classList.add('pf-body', 'antialiased');
        document.documentElement.classList.add('dark');

        return () => {
            document.body.classList.remove('pf-body', 'antialiased');
        };
    }, []);

    return (
        <>
            <Head title="Shehzad Khan — Full Stack Developer">
                <meta
                    name="description"
                    content="Shehzad Khan is a full stack developer in Karachi with 4+ years of experience building multi-tenant ERP, POS, CRM and tax-compliant digital invoicing platforms with Laravel, React, Next.js and NestJS."
                />
                <meta
                    name="keywords"
                    content="Shehzad Khan, full stack developer, Laravel developer, React developer, Next.js, NestJS, ERP, POS, CRM, digital invoicing, FBR, Karachi, Pakistan"
                />
                <meta name="author" content="Shehzad Khan" />
                <meta
                    property="og:title"
                    content="Shehzad Khan — Full Stack Developer"
                />
                <meta
                    property="og:description"
                    content="Enterprise ERP, POS, CRM and e-invoicing platforms. 4+ years shipping production software with Laravel, React, Next.js and NestJS."
                />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_US" />
                <meta
                    property="og:image"
                    content="/images/projects/thumbs/crm-dashboard.jpg"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <link
                    rel="preload"
                    as="image"
                    href="/images/projects/thumbs/crm-dashboard.jpg"
                />
            </Head>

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
        </>
    );
}
