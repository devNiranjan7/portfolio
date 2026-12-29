import { siteUrl, siteName } from "./site";
import { github, linkedin, skills, allProjects } from "./portfolio";

const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Dev Niranjan",
    url: `${siteUrl}/`,
    image: `${siteUrl}/dev-niranjan.webp`,
    jobTitle: "Full-Stack Developer",
    affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Harcourt Butler Technical University, Kanpur",
    },
    knowsAbout: skills.flatMap(([, list]) => list),
    sameAs: [github, linkedin],
};

const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: siteName,
    inLanguage: "en",
    publisher: { "@id": person["@id"] },
};

export const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
        website,
        {
            "@type": "ProfilePage",
            "@id": `${siteUrl}/#profile`,
            url: `${siteUrl}/`,
            isPartOf: { "@id": website["@id"] },
            mainEntity: person,
        },
    ],
};

export const projectsSchema = {
    "@context": "https://schema.org",
    "@graph": [
        website,
        person,
        {
            "@type": "CollectionPage",
            url: `${siteUrl}/projects`,
            name: "All Projects",
            isPartOf: { "@id": website["@id"] },
            mainEntity: {
                "@type": "ItemList",
                itemListElement: allProjects.map((p, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    item: {
                        "@type": "SoftwareSourceCode",
                        name: p.name,
                        description: p.about,
                        url: p.live,
                        codeRepository: p.code,
                        author: { "@id": person["@id"] },
                    },
                })),
            },
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                ["Home", `${siteUrl}/`],
                ["All Projects", `${siteUrl}/projects`],
            ].map(([name, item], i) => ({
                "@type": "ListItem",
                position: i + 1,
                name,
                item,
            })),
        },
    ],
};
