import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import Icon from "../../components/Icon";
import { getEsploraProps } from "../../lib/archive.mjs";

function mapUrl(place) {
  const lat = Number(place.lat).toFixed(5);
  const lng = Number(place.lng).toFixed(5);
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=14/${lat}/${lng}`;
}

export default function EsploraPage({ places = [], dataSource = "Archivio verificato" }) {
  return (
    <Layout
      title="Esplora i 9 Comuni della Grecia Salentina | griko.online"
      description="Atlante storico, toponomastico e culturale dei 9 comuni della Grecia Salentina con fonti verificate Wikipedia e Wikidata."
      breadcrumbs={[{ label: "Esplora" }]}
    >
      <PageHeader
        kicker="Atlante territoriale"
        title="I nove comuni ellenofoni"
        lead="Un'isola linguistica millenaria nel cuore del Salento. Ciascun borgo conserva peculiarità dialettali, architetture ipogee, castelli e tradizioni comunitarie uniche tutelate dalla Legge 482/1999."
        aside={<span className="tag">{dataSource}</span>}
      />

      {places.length === 0 ? (
        <p className="empty">Le schede dei comuni non sono disponibili in archivio.</p>
      ) : (
        <>
          <nav className="jump-nav" aria-label="Vai al comune">
            <span className="jump-nav-label">Vai a</span>
            {places.map((p) => (
              <a key={p.id} href={`#${p.id}`} className="chip">
                {p.nome}
              </a>
            ))}
          </nav>

          <div className="comuni-grid">
            {places.map((p, index) => (
              <article key={p.id} id={p.id} className="comune-card">
                <header className="comune-head">
                  <span className="comune-n" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{p.nome}</h2>
                    <p className="comune-griko notranslate" translate="no">
                      {p.nome_griko}
                      {p.nome_griko_alfabeto ? <span lang="el"> · {p.nome_griko_alfabeto}</span> : null}
                    </p>
                  </div>
                </header>

                <p className="card-meta">
                  <span className="meta-item">
                    {p.popolazione ? `${p.popolazione.toLocaleString("it-IT")} abitanti` : "Popolazione n.d."}
                    {p.anno_popolazione ? ` (${p.anno_popolazione})` : ""}
                  </span>
                  {p.lat && p.lng ? (
                    <a href={mapUrl(p)} target="_blank" rel="noopener noreferrer" className="meta-item meta-link">
                      <Icon name="pin" size={14} /> Apri sulla mappa
                    </a>
                  ) : null}
                </p>

                <p className="comune-history">{p.cenno_storico}</p>

                <div className="comune-highlight">
                  <span className="comune-highlight-label">Da vedere</span>
                  <p>{p.elemento_interesse}</p>
                </div>

                <footer className="comune-sources">
                  <span>Fonti</span>
                  <a
                    href={p.fonte_wikipedia_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Apri la voce Wikipedia di ${p.nome}`}
                  >
                    Wikipedia <Icon name="external" size={13} />
                  </a>
                  <a
                    href={p.fonte_wikidata_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Apri l'elemento Wikidata di ${p.nome}`}
                  >
                    Wikidata <Icon name="external" size={13} />
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </>
      )}
    </Layout>
  );
}

export function getStaticProps() {
  return getEsploraProps();
}
