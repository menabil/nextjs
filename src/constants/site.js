/**
 * Global site configuration and metadata constants
 */
export const siteConfig = {
  name: "NextJS Production Format",
  description: "A production-grade, highly scalable Next.js starter boilerplate.",
  url: process.env.SITE_URL || "http://localhost:3000",
  copyrightYear: 2026,
  ogImage: "https://example.com/og.jpg",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ],
  links: {
    github: "https://github.com",
  },
};
