import refreshed from './refresh-data.json';
import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { blogPosts,researchPosts } from '@/lib/content';
function originalSitemap():MetadataRoute.Sitemap{const base=`https://${site.domain}`;const staticRoutes=['','/about','/services','/contact-us','/blog','/research','/privacy','/terms'];return[...staticRoutes.map((path)=>({url:`${base}${path}`,lastModified:new Date('2026-10-08')})),...refreshed.services.map((s)=>({url:`${base}/services/${s.slug}`,lastModified:new Date('2026-10-08')})),...blogPosts.map((p)=>({url:`${base}/blog/${p.slug}`,lastModified:new Date(p.publishedAt)})),...researchPosts.map((p)=>({url:`${base}/research/${p.slug}`,lastModified:new Date(p.publishedAt)}))]}

export default async function sitemap(){return [...await originalSitemap(), ...[{"url": "https://educationvirtualassistant.com/services/learner-enrollment-monitoring"}, {"url": "https://educationvirtualassistant.com/services/education-communication-automation"}, {"url": "https://educationvirtualassistant.com/services/education-admin-automation"}, {"url": "https://educationvirtualassistant.com/services/education-event-planning"}, {"url": "https://educationvirtualassistant.com/services/education-compliance-support"}, {"url": "https://educationvirtualassistant.com/services/virtual-front-desk"}]]}
