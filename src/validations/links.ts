import { z } from "astro/zod"

import { iconNames, socialIconNames } from "@/data/icons"

const httpsUrlSchema = z.string().refine(
  (value) => {
    try {
      return new URL(value).protocol === "https:"
    } catch {
      return false
    }
  },
  { message: "External links must be absolute https URLs" },
)

const mailtoSchema = z
  .string()
  .regex(
    /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/,
    "Email links must use a valid mailto: address",
  )

const hrefSchema = z.union([httpsUrlSchema, mailtoSchema])

const iconNameSchema = z.enum(iconNames)

const socialIconSchema = z.enum(socialIconNames)

export const actionLinkSchema = z.object({
  id: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "IDs must be lowercase kebab-case"),
  title: z.string().min(1).max(60),
  description: z.string().min(1).max(180),
  href: hrefSchema,
  icon: iconNameSchema,
  featured: z.boolean().default(false),
})

export const socialLinkSchema = actionLinkSchema.extend({
  icon: socialIconSchema,
  featured: z.literal(false).default(false),
})

export const actionLinksSchema = z.array(actionLinkSchema)
export const socialLinksSchema = z.array(socialLinkSchema)
