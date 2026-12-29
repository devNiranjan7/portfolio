"use client";
import { useEffect, useRef, useState } from "react";

export const reduced = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Reveal({
    children,
    className = "",
    delay = 0,
    as: Tag = "div",
    style,
}) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (reduced() || el.getBoundingClientRect().top < innerHeight) return;
        el.classList.add("js-reveal");
        el.style.transitionDelay = `${delay}ms`;
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    el.classList.add("in");
                    io.disconnect();
                }
            },
            { rootMargin: "0px 0px -8% 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [delay]);
    return (
        <Tag ref={ref} className={className} style={style}>
            {children}
        </Tag>
    );
}

export function Glow({ children, className = "" }) {
    return (
        <div
            className={`glowcell ${className}`}
            onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                    "--x",
                    `${e.clientX - r.left}px`,
                );
                e.currentTarget.style.setProperty(
                    "--y",
                    `${e.clientY - r.top}px`,
                );
            }}
        >
            {children}
        </div>
    );
}

/* Words brighten as you scroll past them */
export function ScrollText({ text, className = "" }) {
    const ref = useRef(null);
    const words = text.split(" ");
    const [p, setP] = useState(1);
    useEffect(() => {
        if (reduced()) return;
        const on = () => {
            if (!ref.current) return; // can fire while the page is changing
            const r = ref.current.getBoundingClientRect();
            setP(
                Math.min(
                    1,
                    Math.max(
                        0,
                        (innerHeight * 0.85 - r.top) /
                            (r.height + innerHeight * 0.3),
                    ),
                ),
            );
        };
        on();
        addEventListener("scroll", on, { passive: true });
        return () => removeEventListener("scroll", on);
    }, []);
    return (
        <p ref={ref} className={className}>
            {words.map((w, i) => (
                <span
                    key={i}
                    style={{
                        opacity: i / words.length < p ? 1 : 0.42,
                        transition: "opacity .3s",
                    }}
                >
                    {w}{" "}
                </span>
            ))}
        </p>
    );
}
