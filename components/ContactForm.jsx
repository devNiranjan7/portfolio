"use client";
import { useState } from "react";
import { email } from "@/data/portfolio";

// Set in .env for local runs and in the Vercel environment variables for the live site.
const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm() {
    const [status, setStatus] = useState("");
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
            form.reset();
            setStatus("Message sent.");
        } catch {
            setStatus(`Not sent. Please write to ${email}.`);
        }
    };
    const field =
        "mt-2 w-full rounded-md border border-line bg-[#232322] px-3 py-3 text-base placeholder:text-faint focus:border-gold";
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
