 import type { MetadataRoute } from "next";
 
 export default function sitemap(): MetadataRoute.Sitemap {
   return [
     { url: "https://primex360.com/", changeFrequency: "weekly", priority: 1 },
     { url: "https://primex360.com/solutions", changeFrequency: "monthly", priority: 0.8 },
     { url: "https://primex360.com/company", changeFrequency: "monthly", priority: 0.6 },
     { url: "https://primex360.com/blog", changeFrequency: "weekly", priority: 0.7 },
     { url: "https://primex360.com/contact", changeFrequency: "monthly", priority: 0.7 },
   ];
 }
