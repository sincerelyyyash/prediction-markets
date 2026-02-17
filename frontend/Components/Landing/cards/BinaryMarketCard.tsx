"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, TrendingUp } from "lucide-react";

export default function BinaryMarketCard() {
    const containerRef = useRef<HTMLDivElement>(null);
    const yesRef = useRef<HTMLDivElement>(null);
    const noRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);
    const midPriceRef = useRef<HTMLDivElement>(null);
    const yesPriceRef = useRef<HTMLSpanElement>(null);
    const noPriceRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Pulse animation for prices
            gsap.to([yesPriceRef.current, noPriceRef.current], {
                scale: 1.05,
                color: "#e8622b", // Accent color pulse
                duration: 0.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.4
            });

            // Probability bar drift
            gsap.to(barRef.current, {
                width: "65%", // Slight fluctuation from base 63%
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Mid price tick
            if (midPriceRef.current) {
                gsap.to(midPriceRef.current, {
                    y: -2,
                    opacity: 0.8,
                    duration: 0.2,
                    repeat: -1,
                    repeatDelay: 3,
                    yoyo: true,
                    ease: "power1.out"
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const handleHover = (side: "yes" | "no") => {
        if (side === "yes") {
            gsap.to(noRef.current, { scale: 0.95, opacity: 0.6, duration: 0.3 });
            gsap.to(yesRef.current, { scale: 1.02, opacity: 1, duration: 0.3 });
        } else {
            gsap.to(yesRef.current, { scale: 0.95, opacity: 0.6, duration: 0.3 });
            gsap.to(noRef.current, { scale: 1.02, opacity: 1, duration: 0.3 });
        }
    };

    const handleLeave = () => {
        gsap.to([yesRef.current, noRef.current], { scale: 1, opacity: 1, duration: 0.3 });
    };

    return (
        <div
            ref={containerRef}
            className="w-full h-full flex flex-col relative overflow-hidden bg-transparent select-none"
        >
            {/* Top Section: Event Question */}
            <div className="pt-5 px-5 pb-4 border-b border-card-border/50 bg-card-bg-alt/20 backdrop-blur-sm z-10">
                <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg md:text-xl font-bold text-foreground leading-tight tracking-tight">
                        Will GPT-5 launch before Q4 2025?
                    </h3>
                    <div className="shrink-0 p-1.5 rounded-lg bg-card-bg-alt border border-card-border/50">
                        <TrendingUp className="w-5 h-5 text-accent" />
                    </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-medium text-text-muted px-2 py-0.5 rounded-full bg-card-bg-alt border border-card-border/50 uppercase tracking-wider">
                        AI & Tech
                    </span>
                    <span className="text-[10px] text-text-muted flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                        Live Market
                    </span>
                </div>
            </div>

            {/* Middle Section: Binary Split Interaction */}
            <div className="flex-1 flex flex-row relative">

                {/* YES Side */}
                <div
                    ref={yesRef}
                    className="flex-1 flex flex-col justify-center items-center p-4 border-r border-card-border/30 hover:bg-accent/5 transition-colors cursor-pointer group/yes"
                    onMouseEnter={() => handleHover("yes")}
                    onMouseLeave={handleLeave}
                >
                    <div className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-1 group-hover/yes:text-accent transition-colors">Yes</div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-xs text-accent opacity-60">$</span>
                        <span ref={yesPriceRef} className="text-3xl font-mono font-bold text-foreground tracking-tighter">0.63</span>
                    </div>
                    <div className="text-sm text-accent font-medium mt-1">63% Prob</div>

                    {/* Volume Indicator */}
                    <div className="mt-4 text-[10px] text-text-muted font-mono bg-card-bg-alt/50 px-2 py-1 rounded border border-card-border/30">
                        $124k Vol
                    </div>
                </div>

                {/* Center: Spread & Mid Price */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1 pointer-events-none">
                    <div className="bg-card-bg border border-card-border rounded-full px-3 py-1 shadow-xl flex flex-col items-center min-w-[80px]">
                        <div className="text-[10px] text-text-muted uppercase tracking-wider">Spread</div>
                        <div className="text-xs font-mono font-bold text-foreground">1¢</div>
                    </div>
                    <div ref={midPriceRef} className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg mt-1">
                        Mid: 0.635
                    </div>
                </div>

                {/* NO Side */}
                <div
                    ref={noRef}
                    className="flex-1 flex flex-col justify-center items-center p-4 hover:bg-red-500/5 transition-colors cursor-pointer group/no"
                    onMouseEnter={() => handleHover("no")}
                    onMouseLeave={handleLeave}
                >
                    <div className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-1 group-hover/no:text-red-400 transition-colors">No</div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-xs text-text-muted opacity-60">$</span>
                        <span ref={noPriceRef} className="text-3xl font-mono font-bold text-foreground tracking-tighter">0.37</span>
                    </div>
                    <div className="text-sm text-text-muted font-medium mt-1 group-hover/no:text-red-400 transition-colors">37% Prob</div>

                    {/* Volume Indicator */}
                    <div className="mt-4 text-[10px] text-text-muted font-mono bg-card-bg-alt/50 px-2 py-1 rounded border border-card-border/30">
                        $58k Vol
                    </div>
                </div>
            </div>

            {/* Bottom: Probability Bar */}
            <div className="h-1.5 w-full bg-card-bg-alt relative">
                <div
                    ref={barRef}
                    className="absolute top-0 left-0 h-full bg-accent shadow-[0_0_10px_rgba(232,98,43,0.5)] transition-all duration-300"
                    style={{ width: "63%" }}
                />
            </div>
        </div>
    );
}
