"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Order {
    price: number;
    size: number;
    total: number;
}

export default function LiveOrderBookCard() {
    const containerRef = useRef<HTMLDivElement>(null);
    const bidsRef = useRef<HTMLDivElement>(null);
    const asksRef = useRef<HTMLDivElement>(null);
    const tickerRef = useRef<HTMLDivElement>(null);

    // Initial State - Reduced by one layer (now 8 items)
    const [bids, setBids] = useState<Order[]>([
        { price: 0.63, size: 450, total: 450 },
        { price: 0.62, size: 1200, total: 1650 },
        { price: 0.61, size: 3000, total: 4650 },
        { price: 0.60, size: 5000, total: 9650 },
        { price: 0.59, size: 8500, total: 18150 },
        { price: 0.58, size: 12000, total: 30150 },
        { price: 0.57, size: 15400, total: 45550 },
        { price: 0.56, size: 18200, total: 63750 },
    ]);

    const [asks, setAsks] = useState<Order[]>([
        { price: 0.64, size: 320, total: 320 },
        { price: 0.65, size: 890, total: 1210 },
        { price: 0.66, size: 2100, total: 3310 },
        { price: 0.67, size: 4200, total: 7510 },
        { price: 0.68, size: 7000, total: 14510 },
        { price: 0.69, size: 11000, total: 25510 },
        { price: 0.70, size: 14500, total: 40010 },
        { price: 0.71, size: 17200, total: 57210 },
    ]);

    const [lastTrade, setLastTrade] = useState({ price: 0.64, time: "Now", direction: 'buy' });

    // Simulate Live Trading
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Randomize order sizes
            const interval = setInterval(() => {
                const updateBids = [...bids];
                const updateAsks = [...asks];

                // Randomly modify top 3 rows
                for (let i = 0; i < 3; i++) {
                    if (Math.random() > 0.6) {
                        updateBids[i].size = Math.floor(Math.random() * 1500) + 100;
                        gsap.fromTo(bidsRef.current?.children[i]!,
                            { backgroundColor: "rgba(232, 98, 43, 0.15)" },
                            { backgroundColor: "transparent", duration: 0.4 }
                        );
                    }
                    if (Math.random() > 0.6) {
                        updateAsks[i].size = Math.floor(Math.random() * 1500) + 100;
                        gsap.fromTo(asksRef.current?.children[i]!,
                            { backgroundColor: "rgba(220, 38, 38, 0.15)" },
                            { backgroundColor: "transparent", duration: 0.4 }
                        );
                    }
                }

                // Trade execution with varied size and direction
                if (Math.random() > 0.6) {
                    const isBuy = Math.random() > 0.5;
                    const price = isBuy ? Number((0.64 + Math.random() * 0.01).toFixed(2)) : Number((0.63 - Math.random() * 0.01).toFixed(2));
                    setLastTrade({
                        price,
                        time: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" }) + "." + Math.floor(Math.random() * 99),
                        direction: isBuy ? 'buy' : 'sell'
                    });

                    // Animate ticker
                    gsap.fromTo(tickerRef.current,
                        { y: 5, opacity: 0.8 },
                        { y: 0, opacity: 1, duration: 0.2, ease: "power2.out" }
                    );
                }

                setBids(updateBids);
                setAsks(updateAsks);

            }, 600);

            return () => clearInterval(interval);
        }, containerRef);

        return () => ctx.revert();
    }, [bids, asks]); // Depend on bids/asks for updates

    // Helper to format numbers
    const fmt = (n: number) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n;

    return (
        <div
            ref={containerRef}
            className="w-full h-full flex flex-col relative overflow-hidden bg-transparent select-none font-space"
        >
            {/* Top Section: Label */}
            <div className="pt-3 px-5 pb-2 flex items-center justify-between border-b border-card-border/30 bg-card-bg-alt/20 backdrop-blur-sm z-10">
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <div className="w-2 h-2 rounded-full bg-accent animate-ping absolute opacity-75" />
                        <div className="w-2 h-2 rounded-full bg-accent relative" />
                    </div>
                    <span className="text-xs font-bold text-foreground uppercase tracking-wider">L2 Market Data</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-text-muted bg-card-bg/50 px-2 py-1 rounded border border-card-border/30">
                    <span className="font-medium text-foreground">Live Feed</span>
                </div>
            </div>

            {/* Main Section: Order Book */}
            <div className="flex-1 flex flex-col min-h-0 relative">

                {/* Headers */}
                <div className="grid grid-cols-2 text-[9px] font-semibold text-text-muted px-4 py-2 bg-card-bg-alt/10 uppercase tracking-wider border-b border-card-border/10">
                    <div className="flex justify-between pr-4 items-center">
                        <span>Bid Size</span>
                        <span>Bid Price</span>
                    </div>
                    <div className="flex justify-between pl-4 items-center">
                        <span>Ask Price</span>
                        <span>Ask Size</span>
                    </div>
                </div>

                {/* Book Content */}
                <div className="flex-1 flex items-stretch justify-center relative w-full overflow-hidden">
                    <div className="w-full h-full flex gap-px divide-x divide-card-border/10">

                        {/* Bids (Left) */}
                        <div ref={bidsRef} className="flex-1 flex flex-col pt-1 gap-[1px]">
                            {bids.map((bid, i) => (
                                <div key={`bid-${i}`} className="relative h-5 flex items-center justify-end px-4 group hover:bg-card-bg-alt/20 transition-colors">
                                    {/* Depth Bar */}
                                    <div
                                        className="absolute top-[2px] bottom-[2px] right-0 bg-accent/10 rounded-l-sm transition-all duration-500 ease-out"
                                        style={{ width: `${Math.min((bid.total / 80000) * 100, 100)}%` }}
                                    />
                                    {/* Text */}
                                    <div className="relative flex items-center justify-between w-full z-10">
                                        <span className="text-[10px] font-medium text-text-muted/80 group-hover:text-foreground transition-colors">{fmt(bid.size)}</span>
                                        <span className="text-xs font-bold text-accent">{bid.price.toFixed(2)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Asks (Right) */}
                        <div ref={asksRef} className="flex-1 flex flex-col pt-1 gap-[1px]">
                            {asks.map((ask, i) => (
                                <div key={`ask-${i}`} className="relative h-5 flex items-center justify-start px-4 group hover:bg-card-bg-alt/20 transition-colors">
                                    {/* Depth Bar */}
                                    <div
                                        className="absolute top-[2px] bottom-[2px] left-0 bg-red-500/10 rounded-r-sm transition-all duration-500 ease-out"
                                        style={{ width: `${Math.min((ask.total / 80000) * 100, 100)}%` }}
                                    />
                                    {/* Text */}
                                    <div className="relative flex items-center justify-between w-full z-10">
                                        <span className="text-xs font-bold text-red-400">{ask.price.toFixed(2)}</span>
                                        <span className="text-[10px] font-medium text-text-muted/80 group-hover:text-foreground transition-colors">{fmt(ask.size)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Gradient Overlay for Fade Effect at Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-card-bg to-transparent pointer-events-none z-20" />
                </div>
            </div>

            {/* Lower Section: Last Trade Ticker */}
            <div className="px-5 py-2 bg-card-bg-alt/30 border-t border-card-border flex justify-between items-center text-[10px] z-30">
                <div ref={tickerRef} className="flex items-center gap-2 font-medium">
                    <span className={`flex items-center gap-1 ${lastTrade.direction === 'buy' ? 'text-accent' : 'text-red-400'}`}>
                        <span className="uppercase font-bold">{lastTrade.direction}</span>
                    </span>
                    <span className="text-text-muted">@</span>
                    <span className="text-foreground font-mono font-bold text-xs">{lastTrade.price}</span>
                </div>
                <div className="font-mono text-text-muted/60 text-[9px] bg-card-bg px-1.5 py-0.5 rounded border border-card-border/20">
                    {lastTrade.time}
                </div>
            </div>
        </div>
    );
}
