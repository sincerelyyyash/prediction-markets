import { ArrowIcon } from "@/Components/icons";

export default function HeroContent() {
    return (
        <div className="flex flex-col justify-center pt-2 md:pt-4">
            <h1 className="text-[clamp(38px,4.5vw,58px)] font-bitcount font-medium leading-[1.08] tracking-tight text-foreground mb-6 hero-animate delay-1">
                Predict the future.
                <br />
                Profit from
                <br />
                your insight.
            </h1>

            <p className="text-sm leading-7 text-text-muted max-w-[480px] mb-8 hero-animate delay-2">
                Octamarket is a next-generation prediction market platform. Trade on
                real-world outcomes.
            </p>

            <div className="flex items-center gap-6 hero-animate delay-3">
                <button className="group inline-flex items-center gap-3 py-3.5 px-7 bg-foreground text-background rounded-full text-[15px] font-semibold border-2 border-foreground cursor-pointer transition-all duration-300 hover:bg-transparent hover:text-foreground">
                    Start Trading
                    <span className="w-7 h-7 rounded-full bg-background text-foreground flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowIcon />
                    </span>
                </button>

                <button className="text-[15px] font-medium text-text-secondary underline underline-offset-4 cursor-pointer transition-colors duration-300 bg-transparent border-none p-0 hover:text-foreground">
                    Explore Markets
                </button>
            </div>
        </div>
    );
}
