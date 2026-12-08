import Link from "next/link";
import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";
import Icon from "../../components/Icon";

export default function IlProgettoPage() {
  return (
    <Layout
      title="Il Progetto | griko.online"
      description="Cos'è griko.online, l'origine dei dati dal corso di Daniele Palma e la documentazione aperta della lingua grika."
      breadcrumbs={[{ label: "Il progetto" }]}
    >
      <PageHeader
        kicker="Metodologia e origine"
        title="Il progetto griko.online"
        lead="Uno spazio indipendente per documentare, ascoltare e studiare la lingua della Grecia Salentina."
      />

      <article className="article-prose prose-page">
        <p>
          <strong>griko.online</strong> nasce con un obiettivo chiaro: rendere accessibile e consultabile il patrimonio linguistico della Grecìa Salentina attraverso strumenti digitali moderni e aperti.
        </p>

        <p>
          I dati didattici e lessicali attualmente fruibili sul portale provengono da due importanti fonti aperte della divulgazione contemporanea della Grecìa Salentina:
        </p>

        <ul>
          <li>
            <strong>Daniele Palma:</strong> 73 micro-lezioni didattiche focalizzate su regole morfologiche puntuali e frasario bilingue, da cui è stato estratto il vocabolario di base (684 lessemi).
          </li>
          <li>
            <strong>Carmine Greco:</strong> un corso grammaticale sistematico e organico in 24 lezioni teoriche approfondite (dall'alfabeto alla coniugazione completa del verbo, corredate da proverbi commentati) affiancato da 4 video-letture esegetiche di capolavori della poesia e del canto popolare griko (<em>Kalinifta</em>, <em>Klama</em>, <em>Aremu rindinedda-mu</em>, <em>Agapi-mu fidela protinì</em>).
          </li>
        </ul>

        <p>
          I testi trascritti rappresentano una straordinaria risorsa di documentazione viva, ma non un'edizione cartacea chiusa: sono parte di un cantiere aperto e collaborativo, volto a conservare la voce parlata di chi difende l'idioma sul territorio.
        </p>
      </article>

      <div className="page-actions">
        <Link href="/dizionario" className="btn btn-primary">
          Consulta il dizionario <Icon name="arrow" size={16} />
        </Link>
        <Link href="/ascolta" className="btn btn-ghost">Ascolta i canti</Link>
        <Link href="/leggi" className="btn btn-ghost">Leggi l'antologia</Link>
      </div>
    </Layout>
  );
}
