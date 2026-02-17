"use client";

import { BitcoinIcon } from "@/Components/icons";

export default function FeaturedCard() {
    const outcomes = [
        { name: "Above $100k", chance: "12%", yes: "12¢", no: "88¢" },
        { name: "Btwn $90k-$100k", chance: "35%", yes: "35¢", no: "65¢" },
        { name: "Below $90k", chance: "53%", yes: "53¢", no: "47¢" },
    ];

    return (
        <div className="w-full h-full flex flex-col relative overflow-hidden group bg-transparent">
            {/* Market Header - Compact */}
            <div className="pt-4 px-4 pb-3 flex items-center gap-3 border-b border-card-border/50 bg-card-bg-alt/20">
                <div className="w-9 h-9 rounded-xl bg-card-bg-alt border border-card-border flex items-center justify-center shrink-0 shadow-sm">
                    <BitcoinIcon className="w-5 h-5 text-accent" />
                </div>
                <div className="flex flex-col">
                    <h3 className="text-sm font-bold text-foreground leading-tight">
                        Bitcoin Price on Dec 31?
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-medium text-text-muted px-1.5 rounded bg-card-bg-alt border border-card-border/50">Crypto</span>
                        <span className="text-[10px] text-text-muted">$3.2m Vol</span>
                    </div>
                </div>
            </div>

            {/* Trading Table - Reduced padding, no scroll */}
            <div className="flex-1 flex flex-col w-full overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-[1.5fr_0.5fr_1fr] gap-2 px-4 py-2 border-b border-card-border/30 bg-card-bg-alt/10 text-[9px] font-bold text-text-muted uppercase tracking-wider">
                    <div className="flex items-center">Outcome</div>
                    <div className="flex items-center justify-end">%</div>
                    <div className="flex items-center justify-end pr-1">Trade (Yes/No)</div>
                </div>

                {/* Rows */}
                <div className="flex flex-col divide-y divide-card-border/30">
                    {outcomes.map((outcome, i) => (
                        <div key={i} className="grid grid-cols-[1.5fr_0.5fr_1fr] gap-2 px-4 py-2 hover:bg-card-bg-alt/30 transition-colors cursor-pointer group/row items-center">

                            {/* Outcome Name */}
                            <div className="flex items-center min-w-0">
                                <span className="text-xs font-semibold text-foreground group-hover/row:text-accent transition-colors truncate">
                                    {outcome.name}
                                </span>
                            </div>

                            {/* Percentage */}
                            <div className="flex items-center justify-end">
                                <span className="text-xs font-mono font-medium text-text-secondary">
                                    {outcome.chance}
                                </span>
                            </div>

                            {/* Buy Buttons - Compact & Icon-like */}
                            <div className="flex items-center justify-end gap-1.5 pl-1">
                                <button className="h-6 px-1.5 min-w-[36px] rounded flex items-center justify-center bg-accent/10 hover:bg-accent/20 border border-accent/20 transition-all active:scale-[0.96] group/btn">
                                    <span className="text-[10px] font-mono font-bold text-accent">{outcome.yes}</span>
                                </button>

                                <button className="h-6 px-1.5 min-w-[36px] rounded flex items-center justify-center bg-card-bg border border-card-border hover:border-text-secondary/30 transition-all active:scale-[0.96] opacity-60 hover:opacity-100">
                                    <span className="text-[10px] font-mono font-bold text-text-muted">{outcome.no}</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer Info - Compact */}
            <div className="px-4 py-2.5 bg-card-bg-alt/30 border-t border-card-border flex justify-between items-center mt-auto">
                <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-medium text-text-muted uppercase tracking-wide">Live</span>
                </div>
                <button className="text-[10px] font-semibold text-accent hover:text-accent/80 transition-colors flex items-center gap-1">
                    Market Depth
                    <span className="text-[9px]">→</span>
                </button>
            </div>
        </div>
    );
}
