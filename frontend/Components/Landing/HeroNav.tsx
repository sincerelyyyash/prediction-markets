const NAV_LINKS = ["Markets", "Portfolio", "Learn"] as const;

export default function HeroNav() {
    return (
        <nav className="flex items-center justify-between mb-4 relative z-10 hero-animate">

                <div className="flex items-center justify-center font-extrabold text-xl text-white -tracking-wide shrink-0 font-bitcount">
                    Octamarket
                </div>

                {/* <div className="hidden md:flex items-center gap-1 py-1 px-1.5">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link}
                            className={[
                                "py-2.5 px-6 rounded-full text-sm font-medium cursor-pointer",
                                "transition-all duration-300 border-none bg-transparent",
                                link === "Markets"
                                    ? "text-foreground bg-card-bg-alt border border-card-border"
                                    : "text-text-secondary hover:text-foreground hover:bg-card-bg-alt",
                            ].join(" ")}
                        >
                            {link}
                        </button>
                    ))}
                </div> */}
        </nav>
    );
}
