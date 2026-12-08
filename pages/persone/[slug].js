import ApprofondimentoPage from "../approfondimenti/[slug]";
import { getArticlePageProps } from "../../lib/approfondimenti.mjs";
import { PERSONE_SLUGS } from "../../lib/persone.mjs";

export function getStaticPaths() {
  return {
    paths: PERSONE_SLUGS.map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const props = PERSONE_SLUGS.includes(params.slug) ? getArticlePageProps(params.slug) : null;
  if (!props) return { notFound: true };
  return { props };
}

export default ApprofondimentoPage;
