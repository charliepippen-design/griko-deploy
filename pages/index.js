import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "../components/Layout";
import PoeticCarousel from "../components/PoeticCarousel";
import Icon from "../components/Icon";
import FixedLabel from "../components/FixedLabel";
import ArticleList from "../components/ArticleList";
import { getArchiveCounts, getEsploraProps } from "../lib/archive.mjs";
import { listApprofondimenti } from "../lib/approfondimenti.mjs";

const QUICK_WORDS = ["Kalimèra", "terra", "matthia", "pràma", "chora", "glossa"];

export function getStaticProps() {
  const places = getEsploraProps().props.places.map((place) => ({
    id: place.id,
    nome: place.nome,
    griko: place.nome_griko,
    alfabeto: place.nome_griko_alfabeto,
  }));
  return {
    props: {
      counts: getArchiveCounts(),
      places,
      articles: listApprofondimenti().slice(0, 3),
    },
  };
}

export default function HomePage({ counts, places = [], articles = [] }) {
  const router = useRouter();
  const [quickQuery, setQuickQuery] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = quickQuery.trim();
    router.push(q ? `/dizionario?q=${encodeURIComponent(q)}` : "/dizionario");
  };

  const paths = [
    {
      letter: "α",
      title: "Impara",
      href: "/dizionario",
      text: "Il dizionario bilingue, le regole grammaticali e le lezioni dei corsi di Daniele Palma e Carmine Greco.",
      meta: `${counts.lessemi} lessemi · ${counts.lezioniPalma + counts.lezioniCarmine} lezioni`,
      cta: "Apri il dizionario",
    },
    {
      letter: "β",
      title: "Leggi",
      href: "/leggi",
      text: "Fiabe, canti, morolòja, filastrocche e proverbi della tradizione orale, ciascuno con la sua fonte.",
      meta: `${counts.testi} testi in griko`,
      cta: "Sfoglia l'antologia",
    },
    {
      letter: "γ",
      title: "Ascolta",
      href: "/ascolta",
      text: "I canti più noti della Grecìa, da Kalinifta ad Àremu rindinèddha, letti e commentati da Carmine Greco.",
      meta: "Canti e video-letture",
      cta: "Ascolta i canti",
    },
  ];

  const stats = [
    { n: counts.lessemi, label: "lessemi nel dizionario" },
    { n: counts.lezioniPalma + counts.lezioniCarmine, label: "lezioni di grammatica" },
    { n: counts.testi, label: "testi della tradizione" },
    { n: counts.comuni, label: "comuni ellenofoni" },
  ];

  return (
    <Layout
      title="griko.online | Lingua, memoria e cultura della Grecia Salentina"
      description="Portale culturale dedicato alla tutela, studio e documentazione del patrimonio linguistico griko: dizionario, grammatica, borghi ellenofoni e archivio."
    >
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="eyebrow">Archivio aperto della lingua grika</p>
          <h1>
            Lingua, memoria e <em>voce</em> della Grecìa Salentina
          </h1>
          <p className="home-hero-lead">
            Non un semplice traduttore, ma un archivio vivo per riscoprire il greco del Salento:
            dalla parlata quotidiana tramandata a voce alle memorie dei nove borghi ellenofoni.
          </p>

          <form onSubmit={handleSearchSubmit} className="hero-search" role="search">
            <label htmlFor="hero-search-field" className="hero-search-label">
              Cerca una parola in griko o in italiano
            </label>
            <div className="hero-search-box">
              <Icon name="search" size={20} />
              <input
                id="hero-search-field"
                type="search"
                placeholder="es. kalimera, terra, pràma"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                autoComplete="off"
              />
              <button type="submit" className="btn btn-primary">
                <FixedLabel>Cerca</FixedLabel>
              </button>
            </div>
            <p className="hero-quick">
              <span>Prova con</span>
              {QUICK_WORDS.map((word) => (
                <Link
                  key={word}
                  href={`/dizionario?q=${encodeURIComponent(word)}`}
                  className="chip notranslate"
                  translate="no"
                >
                  {word}
                </Link>
              ))}
            </p>
          </form>
        </div>

        <PoeticCarousel />
      </section>

      <dl className="home-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="home-stat">
            <dt>{stat.label}</dt>
            <dd>{stat.n}</dd>
          </div>
        ))}
      </dl>

      <section className="home-section" aria-labelledby="percorsi-titolo">
        <div className="section-head">
          <div>
            <p className="eyebrow">Da dove cominciare</p>
            <h2 id="percorsi-titolo">Tre modi di entrare nella lingua</h2>
          </div>
        </div>
        <div className="path-grid">
          {paths.map((path) => (
            <Link key={path.href} href={path.href} className="path-card">
              <span className="path-letter" aria-hidden="true">{path.letter}</span>
              <h3><FixedLabel>{path.title}</FixedLabel></h3>
              <p>{path.text}</p>
              <span className="path-meta">{path.meta}</span>
              <span className="text-link">
                {path.cta} <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="comuni-titolo">
        <div className="section-head">
          <div>
            <p className="eyebrow">Il territorio</p>
            <h2 id="comuni-titolo">I nove comuni della Grecìa Salentina</h2>
            <p className="section-sub">
              Ogni paese ha il suo nome in griko, la sua storia e i suoi luoghi. Scegline uno per aprire la scheda.
            </p>
          </div>
          <Link href="/esplora" className="text-link">
            Tutte le schede <Icon name="arrow" size={16} />
          </Link>
        </div>
        <ul className="comuni-tiles">
          {places.map((place, index) => (
            <li key={place.id}>
              <Link href={`/esplora#${place.id}`} className="comune-tile">
                <span className="comune-tile-n">{String(index + 1).padStart(2, "0")}</span>
                <span className="comune-tile-name">{place.nome}</span>
                <span className="comune-tile-griko notranslate" translate="no">
                  {place.griko}
                  {place.alfabeto ? <span lang="el"> · {place.alfabeto}</span> : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {articles.length > 0 ? (
        <section className="home-section" aria-labelledby="letture-titolo">
          <div className="section-head">
            <div>
              <p className="eyebrow">Approfondimenti</p>
              <h2 id="letture-titolo">Ultime letture</h2>
            </div>
            <Link href="/approfondimenti" className="text-link">
              Tutti gli approfondimenti <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ArticleList articles={articles} headingLevel="h3" />
        </section>
      ) : null}

      <section className="home-project">
        <div>
          <p className="eyebrow">Il progetto</p>
          <h2>Un cantiere aperto, con le fonti in vista</h2>
          <p>
            griko.online è un portale indipendente. Ogni lezione, testo e scheda dichiara da dove viene:
            i corsi di Daniele Palma e Carmine Greco, le raccolte storiche, le fonti aperte.
          </p>
        </div>
        <div className="home-project-links">
          <Link href="/il-progetto" className="btn btn-primary">Come nasce il progetto</Link>
          <Link href="/persone" className="btn btn-ghost">Le persone</Link>
          <Link href="/archivio" className="btn btn-ghost">L'archivio</Link>
        </div>
      </section>
    </Layout>
  );
}
