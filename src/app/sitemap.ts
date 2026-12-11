import { MetadataRoute } from 'next'

const LAST_MODIFIED = new Date('2026-12-11')

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.autoskola-falar.cz' 

  return [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/gdpr`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/obchodni-podminky`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
