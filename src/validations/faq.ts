import { z } from "astro/zod"

export const faqItemSchema = z.object({
  question: z.string().min(8).max(120),
  answer: z.string().min(20).max(320),
})

export const faqSchema = z
  .array(faqItemSchema)
  .min(3)
  .refine(
    (items) =>
      new Set(items.map((item) => item.question)).size === items.length,
    { message: "FAQ questions must be unique" },
  )
