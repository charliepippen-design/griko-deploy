import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import ArticleList from "../../components/ArticleList";
import { listApprofondimenti } from "../../lib/approfondimenti.mjs";

export function getStaticProps() {
  return { props: { articles: listApprofondimenti() } };
}

export default function ApprofondimentiIndex({ articles = [] }) {
  return (
    <Layout
      title="Approfondimenti | griko.online"
      description="Saggi e guide sulla lingua grika e sulla Grecìa Salentina, con le fonti di ogni articolo."
      breadcrumbs={[{ label: "Approfondimenti" }]}
    >
      <PageHeader
        kicker="Saggi e guide"
        title="Approfondimenti"
        lead="Testi sulla lingua grika e sui paesi della Grecìa Salentina. Ogni articolo riporta le fonti usate."
      />

      {articles.length === 0 ? (
        <p className="empty">Nessun approfondimento è disponibile.</p>
      ) : (
        <ArticleList articles={articles} />
      )}
    </Layout>
  );
}
