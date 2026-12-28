"use client";
import { useEffect, useState } from "react";
import Resume from "./Resume";
import { nav } from "@/data/portfolio";

export default function Navbar({ base = "" }) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(base ? "work" : "");
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        const on = () => {
            setProgress(
                scrollY /
                    Math.max(
                        1,
                        document.documentElement.scrollHeight - innerHeight,
                    ),
            );
            const cur = ["top", ...nav.map(([, id]) => id)].filter(
                (id) =>
                    document.getElementById(id)?.getBoundingClientRect().top <
                    innerHeight * 0.4,
            );
            if (!base) setActive(cur.at(-1));
        };
        on();
        addEventListener("scroll", on, { passive: true });
        return () => removeEventListener("scroll", on);
    }, []);
    const links = nav.map(([name, id]) => (
        <li key={id}>
            <a
                href={`${base}#${id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-full px-4 py-2 transition ${active === id ? "bg-raised text-bone" : "text-muted hover:text-bone"}`}
            >
                {name}
            </a>
        </li>
    ));
    return (
        <header className="fixed inset-x-0 top-0 z-30 border-b border-line bg-canvas/75 backdrop-blur-xl">
            <nav
                aria-label="Main"
                className="mx-auto flex h-16 max-w-310 items-center justify-between gap-4 px-5"
            >
                <a
                    href={`${base}#top`}
                    className="flex items-center gap-2.5 text-lg font-medium tracking-tight"
                >
                    Dev Niranjan
                </a>
                <ul className="hidden font-label text-[13px] md:flex">
                    {links}
                </ul>
                <div className="flex items-center gap-2">
                    <Resume className="pill-line hidden! h-9! sm:inline-flex!">
                        Resume
                    </Resume>
                    <a href={`${base}#contact`} className="pill pill-bone h-9!">
                        Let&apos;s talk
                    </a>
                    <button
                        className="pill pill-line h-9! px-3! md:hidden!"
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
                    >
                        {open ? "Close" : "Menu"}
                    </button>
                </div>
            </nav>
            {open && (
                <ul className="border-t border-line bg-canvas p-3 font-label md:hidden">
                    {links}
                </ul>
            )}
            <div
                className="absolute -bottom-px left-0 h-px bg-gold"
                style={{ width: `${progress * 100}%` }}
            />
        </header>
    );
}
