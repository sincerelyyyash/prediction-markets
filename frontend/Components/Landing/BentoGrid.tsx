import {
    BinaryMarketCard,
    LiveOrderBookCard,
    LimitOrderCard,
    AccentCard,
    StatCard,
    CommunityCard,
    PartnersCard,
} from "./cards";
import { PixelBlastCard } from "@/Components/PixelBlast";

export default function BentoGrid() {
    return (
        <div className="flex flex-col gap-3 w-full h-full min-h-0 justify-center">

            <div className="flex flex-col sm:flex-row gap-3 hero-animate delay-3 w-full flex-1 min-h-[160px]">
                <PixelBlastCard className="basis-[calc(60%-6px)] h-full" bgColor="bg-card-bg/95">
                    <AccentCard />
                </PixelBlastCard>
                <PixelBlastCard className="basis-[calc(40%-6px)] h-full" bgColor="bg-card-bg/95">
                    <LimitOrderCard />
                </PixelBlastCard>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 hero-animate delay-4 w-full flex-1 min-h-[160px]">
                <PixelBlastCard className="basis-[calc(50%-6px)] h-full" bgColor="bg-card-bg/95">
                    <CommunityCard />
                </PixelBlastCard>
                <PixelBlastCard className="basis-[calc(50%-6px)] h-full" bgColor="bg-card-bg/95">
                    <PartnersCard />
                </PixelBlastCard>
            </div>

            {/* Featured Row - Moved to Bottom */}
            {/* <div className="flex gap-3 hero-animate delay-5 w-full flex-[1.25] min-h-[280px]">
                <PixelBlastCard className="w-full h-full" bgColor="bg-card-bg/95">
                    <LiveOrderBookCard />
                </PixelBlastCard>
            </div> */}

        </div >
    );
}
