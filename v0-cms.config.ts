import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Fabric products',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        category: z.string().min(1),
        description: fields.textarea(),
        image: fields.image(),
        order: z.number(),
        status: z.enum(['draft', 'published']),
      }),
    }),
  },
})
