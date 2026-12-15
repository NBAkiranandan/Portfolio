import { MetadataRoute } from 'next'
import { getAllPostSlugs } from '@/lib/blog'
import { siteConfig } from '@/data/portfolio'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl
  const blogSlugs = getAllPostSlugs()

  const staticRoutes = [
    {
      url: baseUrl,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]

  const blogRoutes = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...blogRoutes]
}
