export type SocialIconKey = "x" | "github" | "linkedin" | "medium" | "mail"

export type SocialLink = {
  icon: SocialIconKey
  title: string
  subtitle?: string
  href: string
}
