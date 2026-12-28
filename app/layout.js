import "@fontsource-variable/geist";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

const title = "Dev Niranjan | Full-Stack Developer";
const description =
    "IT student at HBTU Kanpur building full-stack and machine learning projects.";
// Vercel sets this at build time, so link previews get a full image address.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata = {
    metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
    title,
    description,
    openGraph: {
        title,
        description,
        type: "website",
        images: ["/dev-niranjan.webp"],
    },
    verification: {
        google: "KsG4qnMPayUCoxEZyzfKSqTzpg6dgWFYF3LeV28RkkE",
        other: {
            "p:domain_verify": "cc0fbbd19c40332236d760c592d09bb8",
        },
    },
};

export const viewport = { themeColor: "#151515" };

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-scroll-behavior="smooth">
            <body>{children}</body>
        </html>
    );
}
