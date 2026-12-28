/* Drawn illustrations of each product, not screenshots */
function Frame({ title, side, children }) {
    return (
        <div
            aria-hidden="true"
            className="overflow-hidden rounded-xl border border-white/10 bg-inset text-[13px] shadow-2xl"
        >
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                {[0, 1, 2].map((i) => (
                    <span key={i} className="size-2.5 rounded-full bg-strong" />
                ))}
                <span className="ml-3 font-label text-faint">{title}</span>
            </div>
            <div className="grid min-h-72 grid-cols-[110px_1fr] sm:grid-cols-[140px_1fr]">
                <ul className="space-y-1 border-r border-line p-3 text-faint">
                    {side.map((s, i) => (
                        <li
                            key={s}
                            className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-raised text-bone" : ""}`}
                        >
                            {s}
                        </li>
                    ))}
                </ul>
                <div className="min-w-0 p-4">{children}</div>
            </div>
        </div>
    );
}

export default function Mockup({ view }) {
    if (view === "lab")
        return (
            <Frame
                title="ModelForge (illustration)"
                side={["Experiments", "Datasets", "Compare", "Predict"]}
            >
                <p className="label mb-3">Model comparison</p>
                {[
                    "Random forest",
                    "Logistic regression",
                    "Ridge regression",
                    "Decision tree",
                ].map((m, i) => (
                    <div key={m} className="border-b border-line py-3">
                        <p className="mb-2 truncate text-muted">{m}</p>
                        <div className="h-1.5 rounded-full bg-raised">
                            <div
                                className="bar h-full rounded-full bg-gold"
                                style={{
                                    width: `${[88, 70, 80, 56][i]}%`,
                                    animationDelay: `${i * 0.4}s`,
                                }}
                            />
                        </div>
                    </div>
                ))}
            </Frame>
        );
    if (view === "chat")
        return (
            <Frame
                title="Chat App (illustration)"
                side={["Chats", "Friends", "Media", "Profile"]}
            >
                <div className="flex h-full flex-col justify-end gap-2.5">
                    <p className="self-start rounded-2xl bg-raised px-3 py-2">
                        Is the new build live?
                    </p>
                    <p className="self-end rounded-2xl bg-bone px-3 py-2 text-canvas">
                        Yes, just deployed it.
                    </p>
                    <p className="self-start rounded-2xl bg-raised px-3 py-2">
                        Nice. Send a screenshot?
                    </p>
                    <div className="h-24 w-32 self-end rounded-2xl bg-linear-to-br from-gold/70 to-[#224228]" />
                    <p className="flex gap-1 self-start rounded-2xl bg-raised px-3 py-3">
                        {[0, 1, 2].map((i) => (
                            <span
                                key={i}
                                className="size-1.5 animate-bounce rounded-full bg-muted"
                                style={{ animationDelay: `${i * 0.15}s` }}
                            />
                        ))}
                    </p>
                </div>
            </Frame>
        );
    if (view === "ai")
        return (
            <Frame
                title="Anvyr (illustration)"
                side={["New chat", "Ideas", "Debugging", "Notes"]}
            >
                <div className="flex flex-col gap-3">
                    <p className="self-end rounded-2xl bg-bone px-3 py-2 text-canvas">
                        Explain this error to me.
                    </p>
                    <p className="text-muted">
                        The value is read before it has loaded. Check for it
                        first:
                    </p>
                    <pre className="overflow-hidden rounded-lg border border-line bg-card p-3 text-xs text-gold">
                        {"if (!user) return null;"}
                    </pre>
                    <p className="self-start rounded-md border border-line px-2.5 py-1 text-faint">
                        Regenerate
                    </p>
                </div>
            </Frame>
        );
    if (view === "doctor")
        return (
            <Frame
                title="Prescripto (illustration)"
                side={["Doctors", "Bookings", "Payments", "Profile"]}
            >
                <p className="label mb-3">Pick a time</p>
                <div className="grid grid-cols-3 gap-2 text-center text-muted">
                    {["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"].map(
                        (t, i) => (
                            <span
                                key={t}
                                className={`rounded-lg border py-2 ${i === 2 ? "border-gold bg-gold text-canvas" : "border-line"}`}
                            >
                                {t}
                            </span>
                        ),
                    )}
                </div>
                <p className="mt-4 rounded-full bg-bone py-2 text-center text-canvas">
                    Book appointment
                </p>
            </Frame>
        );
    if (view === "learn")
        return (
            <Frame
                title="Edemy (illustration)"
                side={["Courses", "Learning", "Educator", "Earnings"]}
            >
                <div className="grid h-28 place-items-center rounded-lg bg-linear-to-br from-raised to-inset">
                    <span className="grid size-11 place-items-center rounded-full bg-bone text-canvas">
                        ▶
                    </span>
                </div>
                {[100, 65, 20].map((w, i) => (
                    <div key={w} className="border-b border-line py-3">
                        <p className="mb-2 text-muted">Chapter {i + 1}</p>
                        <div className="h-1.5 rounded-full bg-raised">
                            <div
                                className="h-full rounded-full bg-gold"
                                style={{ width: `${w}%` }}
                            />
                        </div>
                    </div>
                ))}
            </Frame>
        );
    return (
        <Frame
            title="Forever (illustration)"
            side={["Collection", "Orders", "Cart", "Admin"]}
        >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                    "#6b443d",
                    "#5c6f5d",
                    "#af751b",
                    "#4a4741",
                    "#849671",
                    "#39221e",
                ].map((c, i) => (
                    <div key={c}>
                        <div
                            className="aspect-4/5 rounded-lg"
                            style={{
                                background: `linear-gradient(160deg, ${c}, #0e0e0e)`,
                            }}
                        />
                        <div className="mt-2 h-1.5 w-3/4 rounded bg-strong" />
                        <div className="mt-1.5 h-1.5 w-1/3 rounded bg-raised" />
                    </div>
                ))}
            </div>
        </Frame>
    );
}
