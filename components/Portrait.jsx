export default function Portrait() {
    return (
        <div
            className="rise relative mx-auto w-full max-w-110 px-3 py-3"
            style={{ animationDelay: ".15s" }}
        >
            <div className="halo pointer-events-none absolute inset-x-0 -inset-y-16" />
            <div className="arch pointer-events-none absolute inset-0.5 border border-gold/45" />
            <div className="arch relative overflow-hidden bg-[#101010]">
                {/* Static export has no image server, so the sizes are listed in srcSet. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/dev-niranjan.webp"
                    srcSet="/dev-niranjan-480.webp 480w, /dev-niranjan-800.webp 800w, /dev-niranjan.webp 1159w"
                    sizes="(min-width: 480px) 416px, calc(100vw - 64px)"
                    alt="Portrait of Dev Niranjan"
                    width="1159"
                    height="1358"
                    fetchPriority="high"
                    className="block h-auto w-full"
                />
            </div>
        </div>
    );
}
