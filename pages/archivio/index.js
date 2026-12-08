import Link from "next/link";
import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import Icon from "../../components/Icon";

const INTANTO = [
  {
    href: "/approfondimenti/biblioteca-aperta-griko",
    title: "Biblioteca aperta del griko",
    text: "Dove leggere gratis le fonti storiche già digitalizzate.",
  },
  {
    href: "/leggi",
    title: "Antologia di testi",
    text: "Fiabe, canti e proverbi con la fonte di ogni componimento.",
  },
  {
    href: "/approfondimenti",
    title: "Approfondimenti",
    text: "Saggi e guide, ciascuno con la propria bibliografia.",
  },
];

export default function ArchivioPage() {
  return (
    <Layout
      title="Archivio Documentale | griko.online"
      description="Raccolta documentale, testi storici e bibliografia aperta sul griko salentino."
      breadcrumbs={[{ label: "Archivio" }]}
    >
      <PageHeader
        kicker="Fondo documentale"
        title="Archivio"
        lead="Questa sezione fungerà da biblioteca e archivio digitale delle fonti storiche sul dialetto neo-greco del Salento. Raccoglierà riferimenti a glossari d'epoca, saggi linguistici, pubblicazioni aperte e documenti d'archivio per studiosi, studenti e appassionati."
      />

      <div className="notice">
        <strong>In preparazione.</strong> La bibliografia di riferimento e i collegamenti alle collezioni
        digitali ad accesso aperto sono attualmente in fase di strutturazione.
      </div>

      <section className="home-section" aria-labelledby="intanto-titolo">
        <div className="section-head">
          <h2 id="intanto-titolo">Nel frattempo</h2>
        </div>
        <div className="link-cards">
          {INTANTO.map((item) => (
            <Link key={item.href} href={item.href} className="link-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Icon name="arrow" size={18} />
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
