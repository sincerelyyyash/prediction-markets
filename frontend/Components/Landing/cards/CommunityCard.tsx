"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CommunityCard() {
    const [demPercent, setDemPercent] = useState(55);
    const barRef = useRef<HTMLDivElement>(null);
    const demTextRef = useRef<HTMLSpanElement>(null);
    const repTextRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5, yoyo: true });

            // Simulate market sentiment shift
            tl.to({}, {
                duration: 4,
                onUpdate: () => {
                    // Oscillate between 54 and 56
                    const time = Date.now() / 1000;
                    const noise = Math.sin(time) * 1.5;
                    const newDem = 55 + noise;

                    setDemPercent(newDem);

                    // Animate Bar
                    if (barRef.current) {
                        gsap.to(barRef.current, {
                            width: `${newDem}%`,
                            duration: 0.5,
                            ease: "power2.out"
                        });
                    }
                }
            });

        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-between relative overflow-hidden group bg-transparent p-5">
            {/* Header */}
            <div className="flex justify-between items-start mb-2">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary uppercase tracking-wider font-space">
                        <span>US Election 2024</span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground leading-tight font-space">
                        Winner of Popular Vote?
                    </h3>
                </div>
            </div>

            {/* Main Visual: Horizontal Split Bar */}
            <div className="flex flex-col gap-3 mt-1">
                {/* The Bar */}
                <div className="h-8 w-full flex rounded-lg overflow-hidden border border-card-border relative bg-card-bg-alt">
                    {/* Leading Side (Accent) */}
                    <div
                        ref={barRef}
                        className="h-full bg-accent/20 relative group-hover:bg-accent/30 transition-colors flex items-center pl-3 overflow-hidden"
                        style={{ width: '55%' }}
                    >
                        <div className="absolute inset-0 bg-accent/10 w-full h-full animate-pulse opacity-50"></div>
                        <span className="text-[10px] font-bold text-accent z-10 whitespace-nowrap">DEM</span>
                    </div>

                    {/* Center Divider / Slant */}
                    <div
                        className="absolute top-0 bottom-0 w-1 bg-card-bg z-20 transform -skew-x-[12deg] scale-y-110 pointer-events-none transition-all duration-300"
                        style={{ left: `calc(${demPercent}% - 2px)` }}
                    ></div>

                    {/* Trailing Side (Neutral) - Fills remaining space naturally */}
                    <div className="h-full flex-1 flex items-center justify-end pr-3">
                        <span className="text-[10px] font-bold text-text-secondary z-10">REP</span>
                    </div>
                </div>

                {/* Percentage Labels */}
                <div className="flex justify-between items-end px-0.5">
                    <div className="flex flex-col">
                        <span ref={demTextRef} className="text-2xl font-mono font-medium text-foreground tracking-tighter transition-colors">
                            {demPercent.toFixed(1)}%
                        </span>
                        <span className="text-[10px] text-text-muted">Kamala Harris</span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span ref={repTextRef} className="text-2xl font-mono font-medium text-text-secondary tracking-tighter group-hover:text-foreground transition-colors">
                            {(100 - demPercent).toFixed(1)}%
                        </span>
                        <span className="text-[10px] text-text-muted">Donald Trump</span>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-3 pt-3 border-t border-card-border/50 flex justify-between items-center text-[10px] text-text-muted font-medium">
                <span>$182.4m Volume</span>
                <span className="flex items-center gap-1">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
                    </span>
                    High Activity
                </span>
            </div>
        </div>
    );
}
