"use client";

import { useEffect, useRef } from "react";
import HeroNav from "./HeroNav";
import HeroContent from "./HeroContent";
import BentoGrid from "./BentoGrid";
import LaserFlow from "../LaserFlow";

export default function Hero() {
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("hero-visible");
                    }
                });
            },
            { threshold: 0.1 }
        );

        const animatedElements =
            heroRef.current?.querySelectorAll(".hero-animate");
        animatedElements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={heroRef}
            className="hero-glow min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center px-4 md:px-8"
        >

            <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen">
                <LaserFlow
                    horizontalBeamOffset={0.23}
                    verticalBeamOffset={-0.03}
                    color="#e8622b"
                    horizontalSizing={0.5}
                    verticalSizing={2.5}
                    wispDensity={1}
                    wispSpeed={15}
                    wispIntensity={5}
                    flowSpeed={0.35}
                    flowStrength={0.25}
                    fogIntensity={0.45}
                    fogScale={0.3}
                    fogFallSpeed={0.6}
                    decay={1.1}
                    falloffStart={1.2}
                />
            </div>

            <div className="w-full max-w-7xl h-full flex flex-col justify-center py-2 md:py-4 relative z-1">
                <HeroNav />

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 flex-1 min-h-0">
                    <div className="lg:w-1/2 flex items-center">
                        <HeroContent />
                    </div>
                    <div className="lg:w-1/2 mt-[50vh]">
                        <BentoGrid />
                    </div>
                </div>
            </div>
        </section>
    );
}
