---
title: Gabriela Valdespino
description: Learn more about my work and approach
image: https://images.unsplash.com/photo-1701615004837-40d8573b6652?w=400
seo:
  title: Gabriela Valdespino | About
  description: Learn more about my creative practice
---

Welcome! This is your about page. You can customize this content by editing the markdown file at `content/about.md`.

## Artistic Practice

Excessively deep error: TypeScript was trying to infer the complex return type from queryCollection, which created circular/deep type definitions. The type assertion tells TypeScript "use this simpler type instead."

Missing subtitle error: The inferred type from the content collection wasn't properly including the subtitle field. Our explicit type now includes it as optional.

Index signature [key: string]: any: Allows the content collection to include additional properties (like _id, _path, etc.) without causing type errors. 

<!-- ---
title: The Case for Slow Design in a Fast-Paced Digital World
description: Why designing digital experiences that encourage users to slow down
  and engage deeply can lead to more meaningful interactions and better
  outcomes.
date: 2025-01-28
image: https://images.pexels.com/photos/4050314/pexels-photo-4050314.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
minRead: 7
author:
  name: Emma Thompson
  avatar:
    src: https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=1480&auto=format&fit=crop
    alt: Emma Thompson
images:
  - src: https://images.unsplash.com/photo-1701615004837-40d8573b6652?w=400
    alt: Photo 1
  - src: https://images.unsplash.com/photo-1701615004837-40d8573b6652?w=400
    alt: Photo 2
  - src: https://images.unsplash.com/photo-1701615004837-40d8573b6652?w=400
    alt: Photo 3
seo:
  title: About
  description: each page can have its own SEO data
--- -->

<!-- about: defineCollection({
      type: 'page',
      source: 'about.md',
      schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        images: z.array(z.object({
          src: z.string(),
          alt: z.string()
        })).optional(),
        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional()
        }).optional()
      })
    }), -->