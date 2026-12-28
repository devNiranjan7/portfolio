export default function NotFound() {
    return (
        <main className="grid min-h-svh place-items-center px-5 text-center">
            <div>
                <p className="label mb-4">Error 404</p>
                <h1 className="display text-5xl md:text-7xl">Page not found</h1>
                <p className="mt-5 text-lg text-muted">
                    This address does not lead anywhere on this site.
                </p>
                <a href="/" className="pill pill-bone pill-lg mt-9">
                    Back to home
                </a>
            </div>
        </main>
    );
}
