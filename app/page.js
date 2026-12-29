import Navbar from "@/components/Navbar";
import Portrait from "@/components/Portrait";
import Prompt from "@/components/Prompt";
import Resume from "@/components/Resume";
import Skills from "@/components/Skills";
import Mockup from "@/components/Mockup";
import Footer from "@/components/Footer";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/data/site";
import { homeSchema } from "@/data/schema";
import ContactForm from "@/components/ContactForm";
import { Reveal, Glow, ScrollText } from "@/components/fx";
import { email, projects, github, linkedin } from "@/data/portfolio";

const wrap = "mx-auto max-w-[1240px] px-5";
export const metadata = pageMeta(
    "/",
    "Dev Niranjan | Full-Stack Developer",
    "Dev Niranjan is a full-stack developer and IT student at HBTU Kanpur, building web apps with React, Next.js and Node.js and learning machine learning.",
);

const h2 = "display text-5xl md:text-7xl";

const roles = [
    [
        "Development",
        "I design the interface, write the API, model the data and deploy the whole thing.",
        ["React", "Next.js", "FastAPI", "Node.js"],
    ],
    [
        "Programming",
        "I practise data structures and algorithms in Java, and write Python, JavaScript and C.",
        ["Java", "Python", "JavaScript", "C"],
    ],
    [
        "Machine learning",
        "I'm learning by building: data checks, scikit-learn pipelines, model tuning and Kaggle.",
        ["scikit-learn", "Pandas", "NumPy"],
    ],
];

const facts = [
    ["I study", "B.Tech IT at HBTU Kanpur, 2024–2028"],
    ["I build", "Web apps and machine learning tools"],
    ["I practise", "Data structures and algorithms"],
    ["I'm learning", "Machine learning"],
    ["I ship with", "GitHub and Vercel"],
    ["I enjoy", "Hackathons and building in a team"],
    ["Open to", "Internships and collaborations"],
];

function Head({ label, title, children }) {
    return (
        <Reveal className="mb-14 grid items-end gap-6 md:grid-cols-[1.4fr_1fr]">
            <div>
                <p className="label mb-4">{label}</p>
                <h2 className={h2}>{title}</h2>
            </div>
            <p className="max-w-md text-lg text-muted md:justify-self-end">
                {children}
            </p>
        </Reveal>
    );
}

export default function Home() {
    return (
        <>
            <JsonLd data={homeSchema} />
            <Navbar />
            <main id="main">
                <section id="top" className={`${wrap} pb-24 pt-28`}>
                    <div className="grid grid-cols-1 items-center gap-6 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.15fr_1fr] *:min-w-0">
                        <div className="rise">
                            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line py-1.5 pl-3 pr-4 font-label text-[13px] text-muted">
                                <span className="size-2 rounded-full bg-gold" />
                                B.Tech IT, HBTU Kanpur
                            </p>
                            <h1 className="display text-5xl sm:text-6xl xl:text-[72px]">
                                Full-stack developer, learning to teach{" "}
                                <span className="text-gold">machines.</span>
                            </h1>
                            <p className="mt-6 max-w-lg text-lg text-muted">
                                I&apos;m Dev Niranjan. I build web products from
                                interface to database, and I&apos;m growing into
                                machine learning.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Resume className="pill-bone pill-lg" />
                                <a
                                    href="#work"
                                    className="pill pill-line pill-lg"
                                >
                                    View my work
                                </a>
                            </div>
                        </div>
                        <Portrait />
                    </div>
                    <div className="mt-16">
                        <Prompt />
                    </div>
                </section>

                <section
                    id="about"
                    className="border-y border-line bg-inset py-28 md:py-36"
                >
                    <div className={wrap}>
                        <h2 className="label mb-8">About</h2>
                        <ScrollText
                            className="display max-w-5xl text-4xl md:text-6xl"
                            text="I like turning a rough idea into something people can actually use: shaping the screen, building the logic behind it and, more and more, teaching it to learn from data."
                        />
                        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 *:min-w-0">
                            <Reveal className="space-y-5 text-lg text-muted">
                                <p>
                                    <span className="text-bone">
                                        I&apos;m Dev Niranjan
                                    </span>
                                    , a developer who learns best by building. I
                                    enjoy the whole journey, from a blank file
                                    to something live that other people can open
                                    and use.
                                </p>
                                <p>
                                    I care about interfaces that feel simple and
                                    code that is sensible underneath, and I like
                                    finding out why something works, not just
                                    that it does.
                                </p>
                                <p>
                                    Problem solving keeps me sharp, machine
                                    learning keeps me curious, and hackathons
                                    teach me to turn ideas into working things
                                    with a team.
                                </p>
                            </Reveal>
                            <Reveal delay={120}>
                                <dl className="border-t border-line">
                                    {facts.map(([k, v]) => (
                                        <div
                                            key={k}
                                            className="grid grid-cols-[110px_1fr] gap-4 border-b border-line py-4"
                                        >
                                            <dt className="label pt-1">{k}</dt>
                                            <dd>{v}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </Reveal>
                        </div>

                        <div className="mt-20 grid border-l border-t border-line md:grid-cols-3">
                            {roles.map(([t, d, tags], i) => (
                                <Reveal
                                    key={t}
                                    delay={i * 120}
                                    className="border-b border-r border-line"
                                >
                                    <Glow className="flex h-full flex-col p-8 md:p-10">
                                        <h3 className="text-2xl font-normal tracking-tight">
                                            {t}
                                        </h3>
                                        <p className="mb-6 mt-4 text-muted">
                                            {d}
                                        </p>
                                        <ul className="mt-auto flex flex-wrap gap-2 font-label text-xs text-muted">
                                            {tags.map((x) => (
                                                <li
                                                    key={x}
                                                    className="rounded-md border border-line px-2.5 py-1"
                                                >
                                                    {x}
                                                </li>
                                            ))}
                                        </ul>
                                    </Glow>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="skills" className={`${wrap} py-28 md:py-36`}>
                    <Head label="Skills" title="The tech stack I use">
                        Pick a group to see what is in it.
                    </Head>
                    <Reveal>
                        <Skills />
                    </Reveal>
                </section>

                <section id="work" className={`${wrap} pb-28 md:pb-36`}>
                    <Head label="Projects" title="Things I've built">
                        Three products I designed and built.
                    </Head>
                    <div className="space-y-8">
                        {projects.map((p, i) => (
                            <Reveal
                                as="article"
                                key={p.name}
                                className="stack-card panel overflow-hidden rounded-3xl"
                                style={{ top: `${88 + i * 18}px` }}
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] *:min-w-0">
                                    <div className="flex flex-col p-7 md:p-10">
                                        <h3 className="display text-5xl">
                                            {p.name}
                                        </h3>
                                        <p className="mt-5 text-lg">
                                            {p.about}
                                        </p>
                                        <p className="mt-4 text-muted">
                                            {p.detail}
                                        </p>
                                        <ul className="mt-6 flex flex-wrap gap-2 font-label text-xs text-muted">
                                            {p.stack.map((s) => (
                                                <li
                                                    key={s}
                                                    className="rounded-md border border-line px-2.5 py-1"
                                                >
                                                    {s}
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="mt-auto flex flex-wrap gap-3 pt-8">
                                            <a
                                                className="pill pill-bone"
                                                href={p.live}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Open {p.name}
                                            </a>
                                            <a
                                                className="pill pill-line"
                                                href={p.code}
                                                aria-label={`View code for ${p.name}`}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                View code
                                            </a>
                                        </div>
                                    </div>
                                    <div
                                        className="hidden items-center p-10 lg:flex"
                                        style={{
                                            background: `radial-gradient(120% 120% at 80% 0%, ${p.wash}, #1b1b1a)`,
                                        }}
                                    >
                                        <div className="w-full">
                                            <Mockup view={p.view} />
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <div className="mt-12 flex justify-center">
                        <Link href="/projects" className="pill pill-line pill-lg">
                            Show all projects
                        </Link>
                    </div>
                </section>

                <section
                    id="contact"
                    className="relative overflow-hidden border-t border-line py-28 md:py-36"
                >
                    <div className="halo pointer-events-none absolute -bottom-80 left-1/2 size-225 -translate-x-1/2" />
                    <div
                        className={`${wrap} relative grid grid-cols-1 gap-14 lg:grid-cols-2 *:min-w-0`}
                    >
                        <Reveal>
                            <p className="label mb-4">Contact</p>
                            <h2 className="display text-6xl md:text-8xl">
                                Let&apos;s talk
                            </h2>
                            <p className="mt-6 max-w-md text-lg text-muted">
                                Internships, projects or hackathons: send a
                                message and tell me what you have in mind.
                            </p>
                            <a
                                href={`mailto:${email}`}
                                className="mt-8 block break-all text-xl underline decoration-strong underline-offset-8 hover:decoration-gold"
                            >
                                {email}
                            </a>
                            <div className="mt-10 flex flex-wrap gap-3">
                                <a
                                    className="pill pill-line"
                                    href={github}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    GitHub
                                </a>
                                <a
                                    className="pill pill-line"
                                    href={linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    LinkedIn
                                </a>
                                <Resume className="pill-bone" />
                            </div>
                        </Reveal>
                        <Reveal delay={120}>
                            <ContactForm />
                        </Reveal>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
