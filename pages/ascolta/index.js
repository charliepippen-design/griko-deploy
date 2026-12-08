import Link from "next/link";
import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import Icon from "../../components/Icon";
import carmineData from "../../data/carmine_greco_lessons.json";
import { normalizeTitle } from "../../lib/titles.mjs";

export default function AscoltaPage() {
  // Filtra i 4 componimenti poetici e musicali di Carmine Greco
  const poetryWorks = carmineData.lessons.filter((l) => l.is_poetry);
  const grammarCount = carmineData.lessons.filter((l) => !l.is_poetry).length;

  return (
    <Layout
      title="Ascolta | Archivio Sonoro e Canti della Grecìa Salentina | griko.online"
      description="Ascolta i canti tradizionali, i morolòja e le poesie in lingua grika: interpretazione, trascrizione e commento a cura di Carmine Greco."
      breadcrumbs={[{ label: "Ascolta" }]}
    >
      <PageHeader
        kicker="Archivio sonoro · Tradizione orale"
        title="Ascolta la voce del Salento ellenofono"
        lead={
          <>
            Dalle serenate notturne (<em>Kalinifta</em>) ai canti d’amore e dell’emigrazione.
            Ascolta la viva voce del griko attraverso le video-letture e il commento di{" "}
            <strong>Carmine Greco</strong>.
          </>
        }
      />

      <div className="ascolta-grid">
        {poetryWorks.map((item) => (
          <article key={item.video_id} className="ascolta-card">
            <div className="ascolta-media">
              <iframe
                src={item.embed_url}
                title={normalizeTitle(item.title)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="ascolta-body">
              <p className="card-meta">
                <span className="tag">{item.category_label}</span>
                <span className="meta-item">
                  <Icon name="clock" size={14} /> {item.duration} min
                </span>
              </p>
              <h2>{normalizeTitle(item.title)}</h2>
              <p>{item.summary}</p>
              {item.proverb ? <blockquote className="pull-quote">{item.proverb}</blockquote> : null}
              <a href={item.youtube_url} target="_blank" rel="noopener noreferrer" className="text-link">
                Guarda su YouTube <Icon name="external" size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <section className="callout">
        <div>
          <h2>Vuoi ascoltare anche la grammatica parlata?</h2>
          <p>
            Oltre ai canti, Carmine Greco ha registrato un corso sistematico di{" "}
            <strong>{grammarCount} lezioni parlate</strong> (oltre 7 ore di audio): dall'alfabeto alla
            coniugazione dei verbi, con la pronuncia viva delle desinenze e proverbi antichi commentati.
          </p>
        </div>
        <Link href="/dizionario?corso=carmine" className="btn btn-primary">
          Vai alle {grammarCount} lezioni <Icon name="arrow" size={16} />
        </Link>
      </section>
    </Layout>
  );
}
