import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleToc } from '@/components/ArticleToc';
import { MobileToc } from '@/components/MobileToc';
import { blogPosts, blogBySlug } from '@/lib/content';
import { editorialHeroImage, formatEditorialDate, headingId } from '@/lib/editorial';
import { site } from '@/lib/site';

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return href.startsWith('/')
      ? <Link key={index} href={href}>{label}</Link>
      : <a key={index} href={href} rel="noopener noreferrer">{label}</a>;
  });
}

function CtaBanner({ id, placement }: { id: string; placement: string }) {
  return (
    <section className={`cta-banner cta-banner-${placement}`} aria-label="Consultation offer" data-article-banner>
      <div>
        <p className="eyebrow">Practical next step</p>
        <h2>Need a hand with course content?</h2>
        <p>We can help organize lesson files, check handoffs, and keep your library ready for the LMS.</p>
      </div>
      <Link id={id} className="button primary owner-sheet-banner-button" data-banner-cta href="/contact-us">Book a free consultation</Link>
    </section>
  );
}

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return {};
  const canonical = `/blog/${post.slug}`;
  const image = editorialHeroImage(post);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      url: canonical,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      images: [{ url: image, alt: `Editorial illustration for ${post.title}` }]
    }
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .concat(blogPosts.filter((item) => item.slug !== post.slug && item.category !== post.category))
    .slice(0, 3);
  const sectionItems = post.sections.map((section, index) => {
    const label = index === 0 && section.heading.startsWith('Published ') ? 'Workflow overview' : section.heading;
    return { id: headingId(label), label, section, index };
  });
  const tocItems = [
    ...sectionItems.map(({ id, label }) => ({ id, label })),
    { id: 'common-questions', label: 'Common questions' },
    { id: 'get-support', label: 'Get support' }
  ];

  return (
    <main id="main-content" tabIndex={-1} className="editorial-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol><li><Link href="/">Home</Link></li><li><Link href="/blog">Blog</Link></li><li aria-current="page">{post.title}</li></ol>
      </nav>
      <header className="article-hero">
        <div className="article-hero-copy">
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="article-deck">{post.description}</p>
          <dl className="article-meta">
            <div><dt>Published</dt><dd><time dateTime={post.publishedAt}>{formatEditorialDate(post.publishedAt)}</time></dd></div>
            <div><dt>Reading time</dt><dd>{post.readTime}</dd></div>
            <div><dt>By</dt><dd>{site.name} Editorial Team</dd></div>
          </dl>
        </div>
        <figure className="article-hero-media">
          <img src={editorialHeroImage(post)} alt={`Education operations illustration for ${post.title}`} width="1200" height="630" fetchPriority="high" />
        </figure>
      </header>

      <div className="editorial-shell">
        <MobileToc items={tocItems} />
        <article className="editorial-prose" data-article-body>
          <CtaBanner id="cta-blog-top-bookcall" placement="top" />
          {sectionItems.map(({ id, label, section, index }) => (
            <section key={id}>
              <h2 id={id}>{label}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{renderInline(paragraph)}</p>)}
              {section.items ? <ul className="decision-checklist">{section.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}</ul> : null}
              {section.paragraphsAfter?.map((paragraph, paragraphIndex) => <p key={`after-${paragraphIndex}`}>{renderInline(paragraph)}</p>)}
              {index === 1 && <CtaBanner id="cta-blog-middle-bookcall" placement="middle" />}
            </section>
          ))}
          <section>
            <h2 id="common-questions">Common questions</h2>
            {post.faq.map((item) => <div className="answer" key={item.q}><h3>{item.q}</h3><p>{renderInline(item.a)}</p></div>)}
          </section>
          <section id="source-note" className="source-module">
            <h2>References</h2>
            <ol className="reference-list">
              {(post.references?.length ? post.references : [post.source]).map((reference) => (
                <li key={reference.url}><a href={reference.url} rel="noopener noreferrer">{reference.label}</a></li>
              ))}
            </ol>
            <p>This guide uses public guidance as context for workflow design. It is not legal, regulatory, or instructional advice.</p>
          </section>
          <section className="support-module" data-article-banner>
            <p className="eyebrow">Practical next step</p>
            <h2 id="get-support">Shape one controlled support workflow</h2>
            <p>Bring the recurring task that consumes the most attention. We can help define its inputs, decision boundary, handoff, and review points.</p>
            <Link id="cta-blog-final-bookcall" className="button primary owner-sheet-banner-button" data-banner-cta href="/contact-us">Book a free consultation</Link>
          </section>
        </article>

        <aside className="editorial-sidebar" aria-label="Article tools and related reading">
          <ArticleToc items={tocItems} />
          <section className="sidebar-module">
            <p className="eyebrow">About this guide</p>
            <dl><div><dt>Topic</dt><dd>{post.category}</dd></div><div><dt>Updated</dt><dd><time dateTime={post.publishedAt}>{formatEditorialDate(post.publishedAt)}</time></dd></div><div><dt>Source</dt><dd><a href={post.source.url} rel="noopener noreferrer">{post.source.label}</a></dd></div></dl>
          </section>
          {related.length > 0 && (
            <section className="sidebar-module">
              <h2>Related guides</h2>
              <ul>{related.map((item) => <li key={item.slug}><Link href={`/blog/${item.slug}`}>{item.title}</Link></li>)}</ul>
            </section>
          )}
          <Link className="sidebar-action" href={post.internalService}>Explore the related service</Link>
          <Link className="sidebar-action owner-sidebar-cta" href="/contact-us">Book a free consultation</Link>
        </aside>
      </div>
    </main>
  );
}
