"use client";
import { useEffect, useRef } from "react";
import { reduced } from "./fx";

// A gold line grows downward and each fact appears as the line reaches its dot.
export default function Timeline({ items }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        // Leave it fully drawn if motion is reduced or it is already on screen.
        if (reduced() || el.getBoundingClientRect().top < innerHeight) return;
        el.classList.add("tl-wait");
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    el.classList.add("tl-in");
                    io.disconnect();
                }
            },
            { rootMargin: "0px 0px -15% 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return (
        <dl ref={ref} className="timeline">
            {items.map(([k, v], i) => (
                <div key={k} className="tl-item" style={{ "--d": `${i * 280}ms` }}>
                    <dt className="label">{k}</dt>
                    <dd className="mt-1 text-base sm:text-lg">{v}</dd>
                </div>
            ))}
        </dl>
    );
}
