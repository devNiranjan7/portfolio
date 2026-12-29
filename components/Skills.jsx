"use client";
import { useState } from "react";
import { skills } from "@/data/portfolio";
import { Glow } from "./fx";

const notes = {
    Languages:
        "I use Java to practise data structures and algorithms, while Python and JavaScript are what I reach for when building projects. C gave me my grounding in the basics.",
    Frontend:
        "I build interfaces that are responsive, quick to load and easy to understand, so they feel just as comfortable on a phone as they do on a large screen.",
    "Backend and data":
        "This is where I write APIs, handle sign-in and permissions, design databases and keep information in sync, so the app behind the screen stays reliable.",
    "Machine learning":
        "I explore and clean datasets, build training pipelines and compare models carefully, learning what makes a result trustworthy rather than just good on paper.",
    Tools: "These help me track changes, test what I write, manage files and accounts, and take a project from my laptop to a live link that anyone can open.",
};

// Phones and tablets: each group opens in place. Closed rows preview their tools,
// so visitors can see there is something inside.
function Accordion() {
    const [open, setOpen] = useState(0);
    const toggle = (k, button) => {
        setOpen(k === open ? -1 : k);
        // Closing a row above can push the tapped one under the navbar.
        setTimeout(() => {
            const gap = button.getBoundingClientRect().top - 76;
            if (gap < 0) scrollBy({ top: gap });
        }, 320);
    };
    return (
        <div className="space-y-2.5 lg:hidden">
            {skills.map(([g, list], k) => {
                const on = k === open;
                return (
                    <div
                        key={g}
                        className={`overflow-hidden rounded-2xl border bg-card transition has-[button:active]:scale-[0.98] ${on ? "border-gold" : "border-line"}`}
                    >
                        <h3>
                            <button
                                type="button"
                                onClick={(e) => toggle(k, e.currentTarget)}
                                aria-expanded={on}
                                aria-controls={`skill-${k}`}
                                className="block w-full cursor-pointer px-5 py-4 text-left"
                            >
                                <span className="block text-lg tracking-tight">
                                    <span
                                        aria-hidden="true"
                                        className={`mr-3 inline-block h-1.5 rounded-full bg-gold align-middle transition-all ${on ? "w-5" : "w-1.5"}`}
                                    />
                                    {g}
                                </span>
                                {!on && (
                                    <span className="mt-1 block overflow-hidden whitespace-nowrap text-sm text-faint mask-[linear-gradient(90deg,#000_65%,transparent)]">
                                        {list.join(", ")}
                                    </span>
                                )}
                            </button>
                        </h3>
                        <div
                            id={`skill-${k}`}
                            inert={!on}
                            className={`grid transition-[grid-template-rows] duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                        >
                            <div className="overflow-hidden">
                                <p className="px-5 text-muted">{notes[g]}</p>
                                <ul className="flex flex-wrap gap-2 p-5">
                                    {list.map((s) => (
                                        <li
                                            key={s}
                                            className="rounded-xl border border-line bg-inset px-4 py-2.5 text-[15px] tracking-tight"
                                        >
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default function Skills() {
    return (
        <>
            <Accordion />
            <Tabs />
        </>
    );
}

// Laptops and desktops: groups on the left, their tools on the right.
function Tabs() {
    const [i, setI] = useState(0);
    return (
        <div className="hidden overflow-hidden rounded-2xl border border-line lg:grid lg:grid-cols-[300px_1fr]">
            <ul className="border-r border-line">
                {skills.map(([g], k) => (
                    <li key={g} className="border-b border-line last:border-0">
                        <button
                            onClick={() => setI(k)}
                            onPointerEnter={() => setI(k)}
                            aria-pressed={k === i}
                            className={`w-full cursor-pointer px-6 py-4 text-left text-lg tracking-tight transition ${k === i ? "bg-raised text-bone" : "text-faint hover:text-muted"}`}
                        >
                            <span
                                className={`mr-3 inline-block h-1.5 rounded-full bg-gold align-middle transition-all ${k === i ? "w-5" : "w-1.5 opacity-40"}`}
                            />
                            {g}
                        </button>
                    </li>
                ))}
            </ul>
            <div className="flex min-h-75 flex-col bg-inset">
                <p className="p-6 text-muted">{notes[skills[i][0]]}</p>
                <ul key={i} className="mt-auto flex flex-wrap gap-2.5 p-6">
                    {skills[i][1].map((s, k) => (
                        <li
                            key={s}
                            className="pop overflow-hidden rounded-xl border border-line bg-card transition hover:-translate-y-0.5 hover:border-gold"
                            style={{ animationDelay: `${k * 45}ms` }}
                        >
                            <Glow className="px-5 py-3.5 tracking-tight">
                                {s}
                            </Glow>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
