"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Market {
    name: string;
    volume: string;
    price: number;
    change: string;
    isPositive?: boolean;
}

export default function AccentCard() {
    const [markets, setMarkets] = useState<Market[]>([
        { name: "SpaceX Starship Launch", volume: "$2.1m", price: 82, change: "+12%", isPositive: true },
        { name: "Fed Rate Cut in March", volume: "$4.5m", price: 34, change: "-5%" },
        { name: "Oscars: Best Picture", volume: "$890k", price: 18, change: "+8%", isPositive: true },
    ]);

    const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const interval = setInterval(() => {
                // Select random market to update
                const idx = Math.floor(Math.random() * markets.length);
                const market = markets[idx];
                const row = rowRefs.current[idx];

                if (!row) return;

                // Randomly fluctuate price (+1 or -1)
                const direction = Math.random() > 0.5 ? 1 : -1;
                const newPrice = Math.max(1, Math.min(99, market.price + direction));

                // Animate row flash
                const flashColor = direction > 0 ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)"; // Green or Red tint

                gsap.fromTo(row,
                    { backgroundColor: flashColor },
                    { backgroundColor: "transparent", duration: 0.8, ease: "power2.out" }
                );

                // Update text color briefly
                const priceEl = row.querySelector('.price-cell');
                if (priceEl) {
                    gsap.fromTo(priceEl,
                        { color: direction > 0 ? "#4ade80" : "#f87171", scale: 1.1 },
                        { color: "inherit", scale: 1, duration: 0.5 }
                    );
                }

                setMarkets(prev => {
                    const newMarkets = [...prev];
                    newMarkets[idx] = { ...market, price: newPrice };
                    return newMarkets;
                });

            }, 2000);

            return () => clearInterval(interval);
        });

        return () => ctx.revert();
    }, [markets]);

    return (
        <div className="w-full h-full flex flex-col relative overflow-hidden group bg-transparent">
            {/* Header */}
            <div className="px-5 py-4 border-b border-card-border/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-foreground uppercase tracking-wider font-space">
                        Hot Markets
                    </span>
                </div>
                <span className="text-[10px] text-text-muted font-medium bg-card-bg-alt px-2 py-0.5 rounded-full border border-card-border">Top 3 by Vol</span>
            </div>

            {/* Table Header */}
            <div className="px-5 py-2 grid grid-cols-12 gap-2 text-[10px] font-semibold text-text-muted uppercase tracking-wider border-b border-card-border/30 bg-card-bg/50">
                <div className="col-span-6">Market</div>
                <div className="col-span-2 text-right">Vol</div>
                <div className="col-span-2 text-right">Price</div>
                <div className="col-span-2 text-right">24h</div>
            </div>

            {/* List */}
            <div className="flex flex-col">
                {markets.map((market, i) => (
                    <div
                        key={i}
                        ref={el => { if (el) rowRefs.current[i] = el }}
                        className="grid grid-cols-12 gap-2 px-5 py-3 items-center hover:bg-white/[0.02] transition-colors cursor-pointer border-b border-card-border/30 last:border-0 group select-none"
                    >
                        <div className="col-span-6 flex items-center gap-2 overflow-hidden">
                            <div className={`w-1.5 h-1.5 rounded-full ${market.isPositive ? 'bg-accent' : 'bg-text-secondary'} shrink-0`} />
                            <span className="text-xs font-medium text-text-secondary group-hover:text-foreground transition-colors truncate">
                                {market.name}
                            </span>
                        </div>
                        <div className="col-span-2 text-right text-xs text-text-muted font-mono">
                            {market.volume}
                        </div>
                        <div className="col-span-2 text-right price-cell">
                            <span className="text-xs font-bold text-foreground font-mono transition-colors">
                                {market.price}¢
                            </span>
                        </div>
                        <div className={`col-span-2 text-right text-xs font-medium ${market.isPositive ? "text-accent" : "text-text-secondary"}`}>
                            {market.change}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
