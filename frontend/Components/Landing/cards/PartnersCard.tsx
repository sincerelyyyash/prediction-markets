"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Position {
    name: string;
    shares: number;
    avg: number;
    pnl: number;
    color: string;
}

export default function PartnersCard() {
    const [equity, setEquity] = useState(1245.50);
    const [positions, setPositions] = useState<Position[]>([
        { name: "Bitcoin > $90k", shares: 200, avg: 42, pnl: 240, color: "bg-accent" },
        { name: "US Election", shares: 50, avg: 55, pnl: 12, color: "bg-text-secondary" },
    ]);

    const equityRef = useRef<HTMLSpanElement>(null);
    const pnlRefs = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const interval = setInterval(() => {
                // Randomly update PnL slightly
                const idx = Math.floor(Math.random() * positions.length);
                const change = Math.floor(Math.random() * 5) + 1; // +1 to +5
                const direction = Math.random() > 0.4 ? 1 : -1; // Slight bias to up

                const pnlEl = pnlRefs.current[idx];

                if (pnlEl) {
                    // Flash animation
                    const color = direction > 0 ? "#4ade80" : "#f87171";
                    gsap.fromTo(pnlEl,
                        { color: color, scale: 1.1 },
                        { color: "inherit", scale: 1, duration: 0.5, ease: "power2.out" }
                    );
                }

                setPositions(prev => {
                    const newPositions = [...prev];
                    const newPnl = newPositions[idx].pnl + (change * direction);
                    newPositions[idx] = { ...newPositions[idx], pnl: newPnl };

                    // Update total equity
                    const totalChange = change * direction;
                    setEquity(e => e + totalChange);

                    return newPositions;
                });

                // Animate Equity text
                if (equityRef.current) {
                    gsap.fromTo(equityRef.current,
                        { scale: 1.05 },
                        { scale: 1, duration: 0.3 }
                    );
                }

            }, 2500);

            return () => clearInterval(interval);
        });

        return () => ctx.revert();
    }, [positions]); // Dependencies

    return (
        <div className="w-full h-full flex flex-col relative overflow-hidden group bg-transparent p-5">
            {/* Header */}
            <div className="flex justify-between items-center mb-4 border-b border-card-border/50 pb-3">
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider font-space">
                    Your Positions
                </span>
                <div className="flex items-center gap-1.5 bg-accent/10 px-2 py-0.5 rounded-full border border-accent/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] text-accent font-medium font-space">
                        Live P&L
                    </span>
                </div>
            </div>

            {/* Position List */}
            <div className="flex flex-col gap-3">
                {positions.map((pos, i) => (
                    <div key={i} className="flex justify-between items-center group/item">
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                                <span className={`w-1.5 h-1.5 rounded-full ${pos.color}`}></span>
                                <span className="text-xs font-semibold text-foreground group-hover/item:text-accent transition-colors">
                                    {pos.name}
                                </span>
                            </div>
                            <span className="text-[10px] text-text-muted pl-3">
                                {pos.shares} Shares • {pos.avg}¢ Avg
                            </span>
                        </div>
                        <div className="text-right">
                            <span
                                ref={el => { if (el) pnlRefs.current[i] = el }}
                                className={`text-xs font-mono font-medium transition-colors ${pos.pnl > 0 ? 'text-accent' : 'text-red-400'}`}
                            >
                                {pos.pnl >= 0 ? '+' : ''}${Math.abs(pos.pnl)}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer / Total Equity */}
            <div className="mt-auto pt-3 border-t border-dashed border-card-border/50 flex justify-between items-end">
                <span className="text-[10px] text-text-muted font-medium font-space">Total Equity</span>
                <span ref={equityRef} className="text-sm font-space font-bold text-foreground transition-all">
                    ${equity.toFixed(2)}
                </span>
            </div>

            {/* Decorative BG Blob */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full pointer-events-none blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
        </div>
    );
}
