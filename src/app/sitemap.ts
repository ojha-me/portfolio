import type { MetadataRoute } from "next";

const baseUrl = "https://portfolio-eight-orpin-11.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      priority: 1,
    },
    {
      url: `${baseUrl}/projects/leadtanuki`,
      lastModified,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects/sweprep`,
      lastModified,
      priority: 0.8,
    },
  ];
}
