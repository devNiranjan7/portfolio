// The live address. Change it here if you add a custom domain.
export const siteUrl = "https://devniranjan-portfolio.vercel.app";
export const siteName = "Dev Niranjan";

const image = {
    url: "/og.jpg",
    width: 1200,
    height: 630,
    alt: "Dev Niranjan, full-stack developer",
};

// Each page gets its own title, description, canonical URL and social preview.
export function pageMeta(path, title, description) {
    return {
        title,
        description,
        alternates: { canonical: path },
        robots: {
            index: true,
            follow: true,
            googleBot: { "max-image-preview": "large" },
        },
        openGraph: {
            title,
            description,
            url: path,
            siteName,
            locale: "en_IN",
            type: "website",
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}
