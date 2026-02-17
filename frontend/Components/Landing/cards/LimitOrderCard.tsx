"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

interface Order {
    id: string;
    side: "Buy" | "Sell";
    asset: string;
    price: number;
    size: number;
    filled: number;
    status: "Working" | "Filled" | "Canceled";
}

export default function LimitOrderCard() {
    // Initial State: One active working order, a couple of others
    const [orders, setOrders] = useState<Order[]>([
        { id: "1", side: "Buy", asset: "BTC", price: 62500, size: 2.5, filled: 0, status: "Working" },
        { id: "2", side: "Sell", asset: "ETH", price: 3450, size: 15.0, filled: 0, status: "Working" },
        { id: "3", side: "Buy", asset: "SOL", price: 145, size: 500, filled: 0, status: "Working" },
    ]);

    const activeRowRef = useRef<HTMLDivElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });

            // Ensure initial state
            tl.call(() => {
                setOrders(prev => {
                    const newOrders = [...prev];
                    newOrders[0] = { ...newOrders[0], filled: 0, status: "Working" };
                    return newOrders;
                });
                if (progressBarRef.current) gsap.set(progressBarRef.current, { width: "0%" });
                if (activeRowRef.current) gsap.set(activeRowRef.current, { backgroundColor: "transparent" });
            });

            // Animate Fill - Step 1
            if (progressBarRef.current) {
                tl.to(progressBarRef.current, { width: "45%", duration: 1.5, ease: "power2.out" })
                    .call(() => {
                        setOrders(prev => {
                            const newOrders = [...prev];
                            newOrders[0].filled = newOrders[0].size * 0.45;
                            return newOrders;
                        });
                    }, [], "<");
            }

            // Pause
            tl.to({}, { duration: 0.5 });

            // Animate Fill - Step 2 (Complete)
            if (progressBarRef.current) {
                tl.to(progressBarRef.current, { width: "100%", duration: 0.8, ease: "expo.out" })
                    .call(() => {
                        setOrders(prev => {
                            const newOrders = [...prev];
                            newOrders[0].filled = newOrders[0].size;
                            newOrders[0].status = "Filled";
                            return newOrders;
                        });
                    }, [], "<");
            }

            // Flash Row Green on Completion
            if (activeRowRef.current) {
                tl.to(activeRowRef.current, {
                    backgroundColor: "rgba(255, 255, 255, 0.05)", // White tint
                    duration: 0.2,
                    yoyo: true,
                    repeat: 1
                });
            }

            // Wait before reset
            tl.to({}, { duration: 3 });

        });

        return () => ctx.revert();
    }, []);

    // Color helpers
    const getSideColor = (side: string) => side === "Buy" ? "text-accent" : "text-text-secondary";

    return (
        <div className="w-full h-full flex flex-col relative bg-transparent select-none font-space overflow-hidden">

            {/* Header */}
            <div className="pt-3 px-4 pb-2 flex items-center justify-between border-b border-card-border/30 bg-card-bg-alt/20 backdrop-blur-sm z-10">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-foreground uppercase tracking-wide font-space">
                        Active Orders
                    </span>
                </div>
                <div className="flex items-center gap-1.5 px-1.5 py-0.5 rounded bg-card-bg border border-card-border/50 text-[8px] text-text-muted opacity-60">
                    <span>Live</span>
                </div>
            </div>

            {/* Column Headers */}
            <div className="grid grid-cols-12 px-4 py-1.5 border-b border-card-border/20 bg-card-bg/30 text-[9px] text-text-muted uppercase tracking-wider font-sans">
                <div className="col-span-3">Side</div>
                <div className="col-span-3 text-right">Price</div>
                <div className="col-span-3 text-right">Filled</div>
                <div className="col-span-3 text-right">Status</div>
            </div>

            {/* Rows */}
            <div className="flex-1 flex flex-col relative">
                {orders.map((order, idx) => (
                    <div
                        key={order.id}
                        ref={idx === 0 ? activeRowRef : null}
                        className="grid grid-cols-12 items-center px-4 py-2.5 border-b border-card-border/10 relative group hover:bg-white/5 transition-colors"
                    >
                        {/* Progress Bar Background for Active Order */}
                        {idx === 0 && (
                            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                                <div
                                    ref={progressBarRef}
                                    className="h-full bg-accent transition-all duration-75 ease-linear"
                                    style={{ width: '0%' }}
                                />
                            </div>
                        )}

                        <div className={`col-span-3 relative z-10 text-[10px] font-bold ${getSideColor(order.side)}`}>
                            {order.side} <span className="text-text-muted font-normal ml-0.5">{order.asset}</span>
                        </div>
                        <div className="col-span-3 relative z-10 text-right text-[10px] text-foreground">
                            {order.price.toLocaleString()}
                        </div>
                        <div className="col-span-3 relative z-10 text-right text-[10px] text-text-secondary">
                            {idx === 0 ? (
                                <span>
                                    {order.filled.toFixed(1)} <span className="text-text-muted text-[8px]">/ {order.size}</span>
                                </span>
                            ) : (
                                <span>0.0 <span className="text-text-muted text-[8px]">/ {order.size}</span></span>
                            )}
                        </div>
                        <div className="col-span-3 relative z-10 text-right flex justify-end">
                            {order.status === "Working" && (
                                <div className="flex items-center gap-1 text-[9px] text-text-muted font-bold bg-card-bg-alt/50 px-1.5 py-0.5 rounded border border-card-border/50">
                                    <span>Work</span>
                                </div>
                            )}
                            {order.status === "Filled" && (
                                <div className="flex items-center gap-1 text-[9px] text-accent font-bold bg-accent/10 px-1.5 py-0.5 rounded border border-accent/20">
                                    <span>Done</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {/* Empty State Filler */}
                <div className="flex-1 bg-transparent"></div>
            </div>

            {/* Footer */}
            <div className="px-4 py-2 border-t border-card-border/30 bg-card-bg-alt/10 flex justify-between items-center text-[9px] text-text-muted font-sans">
                <span>3 Active</span>
                <span className="hover:text-foreground cursor-pointer transition-colors">View All &rarr;</span>
            </div>

        </div>
    );
}
