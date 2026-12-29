import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Mockup from "@/components/Mockup";
import JsonLd from "@/components/JsonLd";
import { allProjects } from "@/data/portfolio";
import { pageMeta } from "@/data/site";
import { projectsSchema } from "@/data/schema";

export const metadata = pageMeta(
    "/projects",
    "All Projects | Dev Niranjan",
    "Web apps and machine learning projects by Dev Niranjan, including ModelForge, Chat App, Forever and more, with live demos and source code.",
);

export default function Projects() {
    return (
        <>
            <JsonLd data={projectsSchema} />
            <Navbar base="/" />
            <main id="main" className="mx-auto min-h-[80svh] max-w-310 px-5 pb-28 pt-32">
                <Link href="/#work" className="pill pill-line rise">
                    ← Back to home
                </Link>
                <div className="rise mb-14 mt-10">
                    <p className="label mb-4">Projects</p>
                    <h1 className="display text-5xl md:text-7xl">
                        All projects
                    </h1>
                    <p className="mt-5 max-w-lg text-lg text-muted">
                        Web apps and machine learning tools, each with a live
                        demo and its source code.
                    </p>
                </div>
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 *:min-w-0">
                    {allProjects.map((p, i) => (
                        <li
                            key={p.name}
                            className="project-card panel rise flex flex-col overflow-hidden rounded-3xl"
                            style={{ animationDelay: `${i * 40}ms` }}
                        >
                            <div
                                className="h-64 overflow-hidden px-5 pt-7 sm:h-72 sm:px-9 sm:pt-9"
                                style={{
                                    background: `radial-gradient(120% 130% at 80% 0%, ${p.wash}, #1b1b1a)`,
                                }}
                            >
                                <div className="project-shot h-full overflow-hidden">
                                    <Mockup view={p.view} />
                                </div>
                            </div>
                            <div className="flex grow flex-col border-t border-line p-7 md:p-8">
                                <h2 className="display text-4xl">{p.name}</h2>
                                <p className="mt-4 text-muted">{p.about}</p>
                                <ul className="mb-7 mt-5 flex flex-wrap gap-2 font-label text-xs text-muted">
                                    {p.stack.map((s) => (
                                        <li
                                            key={s}
                                            className="rounded-md border border-line px-2.5 py-1"
                                        >
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-auto flex flex-wrap gap-3">
                                    {p.live && (
                                        <a
                                            className="pill pill-bone"
                                            href={p.live}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={`Live demo of ${p.name}`}
                                        >
                                            Live demo
                                        </a>
                                    )}
                                    <a
                                        className="pill pill-line"
                                        href={p.code}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`View code for ${p.name}`}
                                    >
                                        View code
                                    </a>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </main>
            <Footer base="/" />
        </>
    );
}
