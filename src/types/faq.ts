export interface FaqItem {
  question: string
  answer: string
}

export interface FaqPayload {
  profile: {
    name: string
    url: string
    email: string
  }
  page: string
  faqs: FaqItem[]
}
