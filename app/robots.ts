import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // Defines the rules for search engine crawlers
    rules: {
      // The '*' userAgent targets all search engine bots (Googlebot, Bingbot, etc.)
      userAgent: "*",
      
      // Allows crawlers to access all public routes. 
      // Since this is a single-page local business site, we want maximum visibility.
      allow: "/",
      
      // We block internal API routes or private directories (if added later) 
      // to conserve crawl budget and keep search results clean.
      disallow: ["/api/", "/private/"],
    },
    
    // Points search engines directly to the XML sitemap for efficient discovery and indexing.
    sitemap: "https://muskan-dth9.vercel.app/sitemap.xml",
  };
}
