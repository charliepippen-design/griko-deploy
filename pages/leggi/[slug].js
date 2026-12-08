import Link from "next/link";
import Layout from "../../components/Layout";
import TestoCredit from "../../components/TestoCredit";
import Icon from "../../components/Icon";
import { getLeggiTestoProps, listTestiSlugs } from "../../lib/archive.mjs";
import { categoryMeta, excerpt, isGrikoText } from "../../lib/testiMeta";

export default function TestoPage({ testo, precedente = null, successivo = null, posizione = 0, totale = 0 }) {
  const meta = categoryMeta(testo.categoria);
  const griko = isGrikoText(testo.categoria);

  return (
    <Layout
      title={`${testo.titolo} | griko.online`}
      description={excerpt(testo.testo, 160)}
      breadcrumbs={[{ label: "Leggi", href: "/leggi" }, { label: testo.titolo }]}
    >
      <article className="reading">
        <header className="reading-head">
          <p className="eyebrow">
            {meta.label}
            {totale > 1 ? ` · ${posizione} di ${totale}` : ""}
          </p>
          <h1>{testo.titolo}</h1>
        </header>
        {griko ? (
          <p className="reading-text notranslate" translate="no">{testo.testo}</p>
        ) : (
          <p className="reading-text">{testo.testo}</p>
        )}
        <TestoCredit credito={testo.credito} className="reading-source" />
      </article>

      <nav className="pager" aria-label="Altri testi dello stesso genere">
        {precedente ? (
          <Link href={`/leggi/${precedente.slug}`} className="pager-link pager-prev" rel="prev">
            <span className="pager-dir"><Icon name="back" size={15} /> Precedente</span>
            <span className="pager-title">{precedente.titolo}</span>
          </Link>
        ) : <span />}
        <Link href="/leggi" className="pager-all">Tutta l'antologia</Link>
        {successivo ? (
          <Link href={`/leggi/${successivo.slug}`} className="pager-link pager-next" rel="next">
            <span className="pager-dir">Successivo <Icon name="arrow" size={15} /></span>
            <span className="pager-title">{successivo.titolo}</span>
          </Link>
        ) : <span />}
      </nav>
    </Layout>
  );
}

export function getStaticPaths() {
  return {
    paths: listTestiSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return getLeggiTestoProps(params.slug);
}
