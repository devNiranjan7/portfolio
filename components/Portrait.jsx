export default function Portrait() {
    return (
        <div
            className="rise relative mx-auto w-full max-w-110 px-3 py-3"
            style={{ animationDelay: ".15s" }}
        >
            <div className="halo pointer-events-none absolute inset-x-0 -inset-y-16" />
            <div className="arch pointer-events-none absolute inset-0.5 border border-gold/45" />
            <div className="arch relative overflow-hidden bg-[#101010]">
                <img
                    src="dev-niranjan.webp"
                    alt="Dev Niranjan"
                    width="1159"
                    height="1358"
                    fetchPriority="high"
                    className="block h-auto w-full"
                />
            </div>
        </div>
    );
}
