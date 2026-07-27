import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://muskan-dth9.vercel.app";

  // Base routes for the application
  // This array can be easily expanded as new pages (e.g., /services, /contact) are added
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`, // Homepage URL
      lastModified: new Date(),
      changeFrequency: "monthly", // Indicates how often the content typically changes
      priority: 1.0, // Highest priority for the main landing page
    },
    
    // --- TEMPLATE FOR FUTURE PAGES ---
    // Uncomment and modify the block below when adding new routes:
    // {
    //   url: `${baseUrl}/services`,
    //   lastModified: new Date(),
    //   changeFrequency: "weekly",
    //   priority: 0.8,
    // },
  ];

  return routes;
}
