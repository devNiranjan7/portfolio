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

export default function Skills() {
    const [i, setI] = useState(0);
    return (
        <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-[300px_1fr]">
            <ul className="border-line max-lg:border-b lg:border-r">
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
