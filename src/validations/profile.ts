import { z } from "astro/zod"

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const profileSchema = z.object({
  name: z.string().min(1).max(60),
  role: z.string().min(1).max(240),
  intro: z.string().min(1).max(240),
  email: z.string().regex(emailPattern, "Must be a valid email address"),
  avatarUrl: z.string().refine(
    (value) => {
      try {
        return new URL(value).protocol === "https:"
      } catch {
        return false
      }
    },
    { message: "Avatar URL must be absolute https" },
  ),
  avatarAlt: z.string().min(1).max(160),
  siteName: z.string().min(1).max(40),
  siteTitle: z.string().min(1).max(80),
  siteDescription: z.string().min(1).max(200),
  aiSummary: z.string().min(1).max(400),
  twitterHandle: z.string().regex(/^@[A-Za-z0-9_]{1,15}$/),
})
