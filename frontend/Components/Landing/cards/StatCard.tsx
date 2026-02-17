import { ChartBarIcon } from "@/Components/icons";

export default function StatCard() {
    return (
        <div className="w-full h-full flex flex-col justify-between relative overflow-hidden group bg-transparent p-5">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1">
                        Total Volume
                    </span>
                    <div className="text-2xl font-mono font-medium text-foreground tracking-tight">
                        $24.5M
                    </div>
                </div>
                <div className="p-1.5 rounded bg-accent/10 text-accent">
                    <ChartBarIcon className="w-4 h-4" />
                </div>
            </div>

            {/* Middle Chart Visual (Clean SVG Line) */}
            <div className="h-12 w-full relative my-2 opacity-80">
                <svg
                    viewBox="0 0 100 20"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,15 Q10,5 20,12 T40,8 T60,14 T80,5 L100,0"
                        fill="none"
                        stroke="var(--color-accent)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* Gradient Fill under line */}
                    <path
                        d="M0,15 Q10,5 20,12 T40,8 T60,14 T80,5 L100,0 L100,20 L0,20 Z"
                        fill="url(#statGradient)"
                        stroke="none"
                    />
                    <defs>
                        <linearGradient id="statGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {/* Footer Stats */}
            <div className="flex items-center gap-3 pt-3 border-t border-card-border/50">
                <div className="flex items-center gap-1.5">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-accent"></span>
                    <span className="text-[10px] font-medium text-text-secondary">
                        +12.5% vs last week
                    </span>
                </div>
                <div className="w-px h-3 bg-card-border"></div>
                <span className="text-[10px] font-medium text-text-muted">
                    1.2k Active
                </span>
            </div>
        </div>
    );
}
