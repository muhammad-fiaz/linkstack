import type { FaqItem } from "@/types/faq"
import { faqSchema } from "@/validations/faq"

export const faqs: FaqItem[] = faqSchema.parse([
  {
    question: "Who is Muhammad Fiaz?",
    answer:
      "Muhammad Fiaz is a founder, full-stack developer, and open source maintainer. He builds scalable software, developer tools, AI systems, and modern web applications.",
  },
  {
    question: "What does this links page include?",
    answer:
      "It collects Muhammad Fiaz's public links in one place: ways to support his work, his portfolio and profiles, and his social accounts. The page is static and read-only.",
  },
  {
    question: "What technologies does Muhammad Fiaz work with?",
    answer:
      "He works with TypeScript, Rust, Zig, Python, and Go. His focus is developer tools, AI systems, and modern web applications.",
  },
  {
    question: "How can I contact Muhammad Fiaz?",
    answer:
      "Email contact@muhammadfiaz.com. You can also reach him through LinkedIn or the contact options on his portfolio at https://muhammadfiaz.com.",
  },
  {
    question: "Where can I find Muhammad Fiaz's projects?",
    answer:
      "His open source projects are on GitHub at https://github.com/muhammad-fiaz. His portfolio at https://muhammadfiaz.com covers selected work and services.",
  },
  {
    question: "Is Muhammad Fiaz open to collaboration?",
    answer:
      "Yes. He is open to collaborating on ambitious projects. Send a short project summary by email or connect on LinkedIn.",
  },
  {
    question: "How can I support Muhammad Fiaz's work?",
    answer:
      "You can sponsor his open source work through GitHub Sponsors at https://github.com/sponsors/muhammad-fiaz.",
  },
  {
    question: "What is LinkStack?",
    answer:
      "LinkStack is the name of this link-in-bio site. It is built with Astro, React, TypeScript, and Tailwind CSS, and every link is generated from typed local data.",
  },
])
