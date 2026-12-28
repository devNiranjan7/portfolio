"use client";
import { useEffect, useState } from "react";
import { reduced } from "./fx";

const items = [
    [
        "What is Dev building?",
        "Web apps from interface to database, and machine learning projects as he learns. Always something new in progress.",
        "work",
    ],
    [
        "How does Dev do it?",
        "He practises programming on LeetCode and Codeforces and ML on Kaggle, writes the code, pushes it to GitHub and deploys to Vercel.",
        "skills",
    ],
    [
        "How do I reach him?",
        "Treat him like an API: POST your idea through the form below. GitHub and LinkedIn are open endpoints too. Expected response: a human.",
        "contact",
    ],
];

export default function Prompt() {
    const [i, setI] = useState(0);
    const [n, setN] = useState(items[0][0].length);
    useEffect(() => {
        if (reduced()) {
            setN(items[i][0].length);
            return;
        }
        setN(0);
        const t = setInterval(
            () =>
                setN((v) => {
                    if (v >= items[i][0].length) {
                        clearInterval(t);
                        return v;
                    }
                    return v + 1;
                }),
            38,
        );
        return () => clearInterval(t);
    }, [i]);
    const [q, a, to] = items[i];
    return (
        <div className="mx-auto max-w-2xl">
            <div className="rounded-[20px] bg-bone p-4 text-canvas outline outline-offset-[5px] outline-bone/25 shadow-[0_68px_116px_rgb(0_0_0/.35)]">
                <p className="min-h-6 font-normal">
                    {q.slice(0, n)}
                    <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-black align-middle" />
                </p>
                <p
                    aria-live="polite"
                    key={i}
                    className="pop mt-3 min-h-12 text-[15px] text-neutral-600"
                >
                    {a}
                </p>
                <div className="mt-3 flex items-end justify-between gap-3">
                    <span className="rounded-lg bg-[#ced0c6] px-2.5 py-1 font-label text-[13px]">
                        Quick answers
                    </span>
                    <a
                        href={`#${to}`}
                        aria-label="Go to that section"
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-[#518dd2] text-bone transition hover:scale-110"
                    >
                        ↑
                    </a>
                </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
                {items.map(([label], k) => (
                    <button
                        key={label}
                        aria-pressed={k === i}
                        onClick={() => setI(k)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 font-label text-[13px] transition ${k === i ? "border-gold text-bone" : "border-line text-muted hover:border-strong"}`}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </div>
    );
}
