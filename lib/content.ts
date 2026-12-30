import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { december18BlogPosts } from './december18-blog';

// Previous editorial content remains recoverable in Git history.
export const blogPosts: BlogPost[] = [...december18BlogPosts];
export const researchPosts: ResearchPost[] = [];

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/contact-us', label: 'Contact' }
];

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return blogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return researchPosts.find((post) => post.slug === slug); }
