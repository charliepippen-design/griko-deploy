// Intestazione comune delle pagine interne: occhiello, titolo, sommario.
export default function PageHeader({ kicker, title, lead, children, aside = null }) {
  return (
    <header className="page-header">
      <div className="page-header-main">
        {kicker ? <p className="eyebrow">{kicker}</p> : null}
        <h1>{title}</h1>
        {lead ? <p className="page-lead">{lead}</p> : null}
        {children}
      </div>
      {aside ? <div className="page-header-aside">{aside}</div> : null}
    </header>
  );
}
