type TocItem = { id: string; label: string };

export function MobileToc({ items }: { items: TocItem[] }) {
  return (
    <details className="mobile-toc">
      <summary className="mobile-toc-toggle">
        <span>On this page</span>
        <span className="mobile-toc-status" aria-hidden="true" />
      </summary>
      <nav className="mobile-toc-panel" aria-label="Table of contents">
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
