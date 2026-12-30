export type ServiceFaq = { q: string; a: string };
export type ServiceWorkflowStep = { title: string; detail: string };
export type ServiceExample = { title: string; detail: string };
export type Service = {
  slug: string;
  name: string;
  short: string;
  audience: string;
  problem: string;
  scope: string[];
  inputs: string[];
  workflow: ServiceWorkflowStep[];
  deliverables: string[];
  boundaries: string[];
  qualityControls: string[];
  examples: ServiceExample[];
  faqs: ServiceFaq[];
  relatedServices: string[];
  image: { src: string; alt: string; width: number; height: number };
};
export type BlogPost = { slug: string; title: string; description: string; category: string; publishedAt: string; readTime: string; image?: string; sections: { heading: string; paragraphs: string[]; items?: string[]; paragraphsAfter?: string[] }[]; faq: { q: string; a: string }[]; internalService: string; internalSibling?: string; source: { label: string; url: string }; references?: { label: string; url: string }[] };
export type ResearchPost = { slug: string; title: string; summary: string; cluster: string; publishedAt: string; image?: string; finding: string; methodology?: string[]; findings?: string[]; sections?: { heading: string; paragraphs: string[] }[]; sources: { label: string; publisher?: string; url: string; checkedAt?: string }[] };
export type SiteConfig = {
  name: string; domain: string; siteId: string; niche: string; audience: string; design: string;
  eyebrow: string; hero: string; heroAccent: string; heroBody: string; manifesto: string;
  primary: string; secondary: string; accent: string; canvas: string; ink: string;
  displayFont: string; bodyFont: string; heroImage: string; heroAlt: string;
  services: Service[]; categories: string[]; principles: string[]; sources: { label: string; url: string }[];
};
