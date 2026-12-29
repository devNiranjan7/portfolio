import Link from "next/link";
import { nav, github, linkedin } from "@/data/portfolio";

const wrap = "mx-auto max-w-[1240px] px-5";

export default function Footer({ base = "" }) {
    const A = base ? Link : "a";
    return (
        <footer className="border-t border-strong pt-16">
            <div className={`${wrap} flex flex-wrap justify-between gap-10`}>
                <p className="max-w-xs text-muted">
                    Developer and programmer from Kanpur, India, building for
                    the web and learning machine learning.
                </p>
                <div className="flex gap-16">
                    <nav aria-label="Footer">
                        <p className="label mb-4">Page</p>
                        <ul className="space-y-2">
                            {nav.map(([n, id]) => (
                                <li key={id}>
                                    <A
                                        className="hover:text-gold"
                                        href={`${base}#${id}`}
                                    >
                                        {n}
                                    </A>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div>
                        <p className="label mb-4">Elsewhere</p>
                        <ul className="space-y-2">
                            {[
                                ["GitHub", github],
                                ["LinkedIn", linkedin],
                            ].map(([n, u]) => (
                                <li key={n}>
                                    <a
                                        className="hover:text-gold"
                                        href={u}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {n}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <svg
                viewBox="0 0 1000 150"
                className={`${wrap} mt-14 block w-full`}
                aria-hidden="true"
            >
                <text
                    x="0"
                    y="128"
                    textLength="1000"
                    lengthAdjust="spacingAndGlyphs"
                    fill="#e9ebdf"
                    style={{
                        font: "300 160px 'Geist Variable', sans-serif",
                        letterSpacing: "-6px",
                    }}
                >
                    Dev Niranjan
                </text>
            </svg>
            <p className={`${wrap} label py-6`}>
                © {new Date().getFullYear()} Dev Niranjan
            </p>
        </footer>
    );
}
