import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import ArticleList from "../../components/ArticleList";
import { listPersone } from "../../lib/approfondimenti.mjs";

export function getStaticProps() {
  return { props: { articles: listPersone() } };
}

export default function PersonePage({ articles = [] }) {
  return (
    <Layout
      title="Persone | griko.online"
      description="Schede biografiche di chi ha documentato e cantato il griko, con le fonti di ogni scheda."
      breadcrumbs={[{ label: "Persone" }]}
    >
      <PageHeader
        kicker="Memoria e biografie"
        title="Persone"
        lead="Schede biografiche di chi ha documentato e cantato il griko, con le fonti di ogni scheda."
      />

      {articles.length === 0 ? (
        <p className="empty">Nessuna scheda è disponibile.</p>
      ) : (
        <ArticleList articles={articles} />
      )}
    </Layout>
  );
}
