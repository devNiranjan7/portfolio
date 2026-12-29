export const dynamic = "force-static";

export default function manifest() {
    return {
        name: "Dev Niranjan, Full-Stack Developer",
        short_name: "Dev Niranjan",
        description: "Portfolio and projects of Dev Niranjan.",
        start_url: "/",
        display: "browser",
        background_color: "#151515",
        theme_color: "#151515",
        icons: [
            { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
            {
                src: "/icon-maskable.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable",
            },
        ],
    };
}
