"use client";
import { useState } from "react";
import { email } from "@/data/portfolio";

// Set in .env for local runs and in the Vercel environment variables for the live site.
const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm() {
    const [status, setStatus] = useState("");
    const [sender, setSender] = useState("");
    const submit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const f = Object.fromEntries(new FormData(form));
        if (!key) {
            location.href = `mailto:${email}?subject=${encodeURIComponent(`Message from ${f.name}`)}&body=${encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)}`;
            setStatus(
                `Your mail app should open. If it doesn't, write to ${email}.`,
            );
            return;
        }
        setStatus("Sending");
        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ access_key: key, ...f }),
            });
            if (!res.ok) throw new Error();
            setStatus("");
            setSender(f.name.trim().split(/\s+/)[0] || "there");
        } catch {
            setStatus(`Not sent. Please write to ${email}.`);
        }
    };
    const field =
        "mt-2 w-full rounded-md border border-line bg-[#232322] px-3 py-3 text-base placeholder:text-faint focus:border-gold";
    if (sender)
        return (
            <div
                role="status"
                className="panel pop flex min-h-105 flex-col items-center justify-center rounded-2xl p-8 text-center"
            >
                <span
                    aria-hidden="true"
                    className="grid size-16 place-items-center rounded-full border border-gold text-3xl text-gold"
                >
                    ✓
                </span>
                <h3 className="display mt-7 text-4xl break-words max-w-full">
                    Thank you, {sender}!
                </h3>
                <p className="mt-4 max-w-sm text-muted">
                    Your message has reached me. I&apos;ll reply to you by email
                    soon.
                </p>
                <button
                    type="button"
                    className="pill pill-line mt-8"
                    onClick={() => setSender("")}
                >
                    Send another message
                </button>
            </div>
        );
    return (
        <form
            onSubmit={submit}
            className="panel space-y-5 rounded-2xl p-6 md:p-8"
        >
            <div className="grid gap-5 sm:grid-cols-2">
                <label className="label">
                    Name
                    <input
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        className={`${field} font-sans normal-case tracking-normal text-bone`}
                    />
                </label>
                <label className="label">
                    Email
                    <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        className={`${field} font-sans normal-case tracking-normal text-bone`}
                    />
                </label>
            </div>
            <label className="label block">
                Message
                <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="What would you like to talk about?"
                    className={`${field} resize-none font-sans normal-case tracking-normal text-bone`}
                />
            </label>
            <button className="pill pill-bone w-full">Send message</button>
            <p role="status" className="text-sm text-muted">
                {status}
            </p>
        </form>
    );
}
