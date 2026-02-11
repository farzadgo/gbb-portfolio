import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    about: defineCollection({
      type: 'page',
      source: 'about.md',
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        image: z.string().optional(),
        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional()
        }).optional()
      })
    }),
    works: defineCollection({
      type: 'page',
      source: 'works/*.md',
      schema: z.object({
        title: z.string(),
        subtitle: z.string().optional(),
        date: z.string(),
        slug: z.string(),
        credits: z.string().optional(),
        thumb: z.string().optional()
      })
    })
  }
})
