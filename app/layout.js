import "@fontsource-variable/geist";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { siteUrl, siteName } from "@/data/site";

export const metadata = {
    metadataBase: new URL(siteUrl),
    title: "Dev Niranjan | Full-Stack Developer",
    applicationName: siteName,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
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
            <body>
                <a href="#main" className="skip">
                    Skip to content
                </a>
                {children}
            </body>
        </html>
    );
}
