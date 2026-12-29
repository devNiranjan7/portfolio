import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

// Add a line here when you add a page.
export default function sitemap() {
    return [{ url: `${siteUrl}/` }, { url: `${siteUrl}/projects` }];
}
