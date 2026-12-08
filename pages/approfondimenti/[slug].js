import Link from "next/link";
import Layout from "../../components/Layout";
import { normalizeTitle } from "../../lib/titles.mjs";
import ArticleList from "../../components/ArticleList";
import Icon from "../../components/Icon";
import { getArticlePageProps, listApprofondimenti } from "../../lib/approfondimenti.mjs";
import { PERSONE_SLUGS } from "../../lib/persone.mjs";

export function getStaticPaths() {
  return {
    paths: listApprofondimenti()
      .filter((article) => !PERSONE_SLUGS.includes(article.slug))
      .map((article) => ({ params: { slug: article.slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const props = getArticlePageProps(params.slug);
  if (!props) return { notFound: true };
  return { props };
}

export function citationEntry(source) {
  const entry = {
    "@type": "CreativeWork",
    name: source.title,
    url: source.url,
    author: source.author,
  };
  if (source.publication) {
    entry.isPartOf = { "@type": "CreativeWork", name: source.publication };
  }
  if (/^\d{4}$/.test(String(source.year))) {
    entry.datePublished = String(source.year);
  }
  return entry;
}

function shareImage(article) {
  const dedicated = article.ogImage;
  const image = dedicated && dedicated.src
    ? dedicated
    : (article.images || []).find((item) => item.mime === "image/jpeg" || item.mime === "image/png");
  if (!image) return null;
  return {
    url: `https://www.griko.online${image.src}`,
    alt: image.alt,
    width: image.width || 0,
    height: image.height || 0,
  };
}

function OgNote({ note }) {
  const match = /\((https?:\/\/[^\s)]+)\)/.exec(note);
  if (!match) return <p className="article-og-note">{note}</p>;
  const before = note.slice(0, match.index + 1);
  const after = note.slice(match.index + match[0].length - 1);
  return (
    <p className="article-og-note">
      {before}
      <a href={match[1]} target="_blank" rel="noopener noreferrer">{match[1]}</a>
      {after}
    </p>
  );
}

function articleJsonLd(article) {
  const image = shareImage(article);
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: normalizeTitle(article.title),
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "it",
    keywords: article.keywords,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.griko.online${article.path}`,
    },
    author: {
      "@type": "Organization",
      name: "griko.online",
      url: "https://www.griko.online",
    },
    publisher: {
      "@type": "Organization",
      name: "griko.online",
      url: "https://www.griko.online",
      logo: {
        "@type": "ImageObject",
        url: "https://www.griko.online/images/og-share.jpg",
        width: 1200,
        height: 630,
      },
    },
    citation: (article.sources || []).map(citationEntry),
  };
  if (image) data.image = [image.url];
  return data;
}

export default function ApprofondimentoPage({ article, toc = [], related = [] }) {
  const isPersona = PERSONE_SLUGS.includes(article.slug);
  const sectionHref = isPersona ? "/persone" : "/approfondimenti";
  const sectionLabel = isPersona ? "Persone" : "Approfondimenti";
  const image = shareImage(article);
  const tocItems = [
    ...toc,
    { id: "fonti-titolo", label: "Fonti" },
    { id: "nota-titolo", label: "Nota sui diritti" },
  ];
  return (
    <Layout
      title={`${article.title} | griko.online`}
      description={article.description}
      ogType="article"
      ogImage={image ? image.url : ""}
      ogImageAlt={image ? image.alt : ""}
      ogImageWidth={image ? image.width : 0}
      ogImageHeight={image ? image.height : 0}
      publishedTime={article.date}
      jsonLd={articleJsonLd(article)}
      breadcrumbs={[{ label: sectionLabel, href: sectionHref }, { label: article.title }]}
    >
      <article className="article-sheet">
        <header className="article-header">
          <p className="eyebrow">
            <Link href={sectionHref}>{sectionLabel}</Link>
            <span aria-hidden="true"> · </span>
            <time dateTime={article.date}>{article.dateLabel}</time>
          </p>
          <h1>{article.title}</h1>
          <p className="article-lead">{article.description}</p>
        </header>

        <div className="article-layout">
          <aside className="article-toc" aria-label="Indice dell'articolo">
            <details open>
              <summary>
                In questa pagina <Icon name="chevronDown" size={16} />
              </summary>
              <ol>
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </details>
          </aside>

          <div className="article-main">
            {article.images.length > 0 ? (
              <div className="article-figures">
                {article.images.map((item) => (
                  <figure key={item.src} className="article-figure">
                    {item.webp ? (
                      <picture>
                        <source srcSet={item.webp} type="image/webp" />
                        <img
                          src={item.src}
                          alt={item.alt}
                          width={item.width || undefined}
                          height={item.height || undefined}
                        />
                      </picture>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={item.width || undefined}
                        height={item.height || undefined}
                      />
                    )}
                    <figcaption>
                      {item.caption ? <span className="article-figure-caption">{item.caption}</span> : null}
                      <span className="article-figure-credit">{item.credit}</span>
                      {item.note ? <span className="article-figure-note">{item.note}</span> : null}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : null}

            {article.ogImage && article.ogImage.note ? <OgNote note={article.ogImage.note} /> : null}

            <div className="article-prose" dangerouslySetInnerHTML={{ __html: article.bodyHtml }} />

            <section className="article-fonti" aria-labelledby="fonti-titolo">
              <h2 id="fonti-titolo">Fonti</h2>
              <div dangerouslySetInnerHTML={{ __html: article.fontiHtml }} />
            </section>

            <section className="article-nota" aria-labelledby="nota-titolo">
              <h2 id="nota-titolo">Nota sui diritti</h2>
              <div dangerouslySetInnerHTML={{ __html: article.notaHtml }} />
            </section>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="related" aria-labelledby="altre-letture">
          <div className="section-head">
            <h2 id="altre-letture">Continua a leggere</h2>
            <Link href="/approfondimenti" className="text-link">
              Tutti gli approfondimenti <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ArticleList articles={related} headingLevel="h3" />
        </section>
      ) : null}
    </Layout>
  );
}
