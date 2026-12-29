import Link from "next/link";

export const metadata = { title: "Page not found | Dev Niranjan" };

export default function NotFound() {
    return (
        <main id="main" className="grid min-h-svh place-items-center px-5 text-center">
            <div>
                <p className="label mb-4">Error 404</p>
                <h1 className="display text-5xl md:text-7xl">Page not found</h1>
                <p className="mt-5 text-lg text-muted">
                    This address does not lead anywhere on this site.
                </p>
                <Link href="/" className="pill pill-bone pill-lg mt-9">
                    Back to home
                </Link>
            </div>
        </main>
    );
}
