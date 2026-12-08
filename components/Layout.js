import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import GoogleTranslate from "./GoogleTranslate";
import CookieBanner from "./CookieBanner";
import GrikoLogo from "./GrikoLogo";
import Icon from "./Icon";
import FixedLabel from "./FixedLabel";
import { COMUNI } from "../lib/comuni.mjs";
import { normalizeJsonLdNames, normalizeTitle } from "../lib/titles.mjs";

// Navigazione principale: le sei sezioni di contenuto.
const NAV_ITEMS = [
  { label: "Impara", href: "/dizionario", hint: "Dizionario, grammatica e lezioni" },
  { label: "Leggi", href: "/leggi", hint: "Antologia di testi in griko" },
  { label: "Ascolta", href: "/ascolta", hint: "Canti e letture commentate" },
  { label: "Esplora", href: "/esplora", hint: "I nove comuni ellenofoni" },
  { label: "Approfondimenti", href: "/approfondimenti", hint: "Saggi e guide con le fonti" },
  { label: "Persone", href: "/persone", hint: "Chi ha documentato il griko" },
];

// Pagine di servizio: barra superiore, menu mobile e piè di pagina.
const SECONDARY_ITEMS = [
  { label: "Il progetto", href: "/il-progetto" },
  { label: "Archivio", href: "/archivio" },
];

export default function Layout({
  children,
  title = "griko.online | Lingua e cultura della Grecia Salentina",
  description = "Portale dedicato alla tutela, documentazione e riscoperta della lingua grika e delle tradizioni della Grecia Salentina.",
  ogType = "website",
  ogImage = "",
  ogImageAlt = "",
  ogImageWidth = 0,
  ogImageHeight = 0,
  publishedTime = "",
  jsonLd = null,
  breadcrumbs = null,
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  // Menu e ricerca si chiudono a ogni cambio di pagina e con Esc.
  useEffect(() => {
    const close = () => {
      setMenuOpen(false);
      setSearchOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    router.events.on("routeChangeStart", close);
    window.addEventListener("keydown", onKey);
    return () => {
      router.events.off("routeChangeStart", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [router.events]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) searchInputRef.current.focus();
  }, [searchOpen]);

  const submitSearch = (event) => {
    event.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/dizionario?q=${encodeURIComponent(q)}` : "/dizionario");
  };

  const isActive = (href) => {
    if (href === "/") {
      return router.pathname === "/";
    }
    return router.pathname.startsWith(href);
  };

  const cleanPath = router.asPath ? router.asPath.split("?")[0] : "";
  const canonicalUrl = `https://www.griko.online${cleanPath === "/" ? "" : cleanPath}`;

  const pageTitle = normalizeTitle(title);
  const defaultShareImage = "https://www.griko.online/images/og-share.jpg";
  const shareImage = ogImage || defaultShareImage;
  const shareAlt = ogImageAlt || "griko.online | Portale culturale della Grecìa Salentina";
  const shareWidth = ogImage ? ogImageWidth : 1200;
  const shareHeight = ogImage ? ogImageHeight : 630;
  const schemaOrgJSONLD = normalizeJsonLdNames([
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "griko.online",
      "url": "https://www.griko.online",
      "description": "Portale culturale aperto dedicato alla tutela, studio e documentazione della lingua grika e della Grecìa Salentina.",
      "inLanguage": ["it", "el"],
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.griko.online/dizionario?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "griko.online",
      "url": "https://www.griko.online",
      "logo": "https://www.griko.online/images/og-share.jpg",
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Grecìa Salentina, Puglia, Italia"
      },
      "knowsAbout": [
        "Lingua Grika",
        "Grecìa Salentina",
        "Dialetti italo-greci",
        "Cultura e folklore del Salento",
        "Legge 482/1999"
      ]
    }
  ]);

  return (
    <div className="site-wrapper">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />

        {/* Canonical URL per evitare duplicati */}
        <link rel="canonical" href={canonicalUrl} />

        {/* Favicon Adattiva (Dark & Light) */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        {/* Direttive per Motori di Ricerca (Googlebot, Bingbot) e Crawler AI */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />

        {/* Parole chiave ed entità territoriali */}
        <meta name="keywords" content="griko, greco salentino, lingua grika, grecia salentina, dizionario griko, grammatica griko, salento, puglia, calimera, martano, martignano, corigliano dotranto, soleto, sternatia, melpignano, zollino, castrignano dei greci, canzoni griche, kalinifta, canti salentini, minoranza linguistica" />
        <meta name="author" content="griko.online" />
        <meta name="geo.region" content="IT-LE" />
        <meta name="geo.placename" content="Grecìa Salentina, Salento, Puglia, Italia" />

        {/* Open Graph (Facebook, WhatsApp, LinkedIn, Telegram, AI Chat Previews) */}
        <meta property="og:site_name" content="griko.online" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content={ogType} />
        <meta property="og:locale" content="it_IT" />
        <meta property="og:image" content={shareImage} />
        {shareWidth > 0 ? <meta property="og:image:width" content={String(shareWidth)} /> : null}
        {shareHeight > 0 ? <meta property="og:image:height" content={String(shareHeight)} /> : null}
        <meta property="og:image:alt" content={shareAlt} />
        {publishedTime ? <meta property="article:published_time" content={publishedTime} /> : null}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={shareImage} />

        {/* Schema.org Structured Data (JSON-LD) per Google e AI Knowledge Graph */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgJSONLD) }}
        />
        {jsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(normalizeJsonLdNames(jsonLd)) }}
          />
        ) : null}
      </Head>

      <a className="skip-link" href="#contenuto">Vai al contenuto</a>

      {/* Barra di servizio: pagine secondarie, lingua, tema */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <span className="utility-tagline">
            Lingua di minoranza della Grecìa Salentina · tutelata dalla Legge 482/1999
          </span>
          <div className="utility-tools">
            {SECONDARY_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`utility-link ${isActive(item.href) ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
            <GoogleTranslate />
            <ThemeToggle />
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="griko.online, pagina iniziale">
            <GrikoLogo size={38} className="brand-logo" />
            <span className="brand-text">
              <span className="brand-title notranslate" translate="no">
                griko<span className="brand-dot">.</span>online
              </span>
              <span className="brand-subtitle">Lingua e cultura della Grecìa Salentina</span>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="Sezioni del sito">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link ${isActive(item.href) ? "active" : ""}`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    <FixedLabel>{item.label}</FixedLabel>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`icon-btn search-toggle ${searchOpen ? "is-on" : ""}`}
              onClick={() => {
                setSearchOpen(!searchOpen);
                setMenuOpen(false);
              }}
              aria-label={searchOpen ? "Chiudi la ricerca" : "Cerca nel dizionario"}
              aria-expanded={searchOpen}
              aria-controls="ricerca-rapida"
            >
              <Icon name={searchOpen ? "close" : "search"} />
              <span className="search-toggle-label"><FixedLabel>Cerca</FixedLabel></span>
            </button>
            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => {
                setMenuOpen(!menuOpen);
                setSearchOpen(false);
              }}
              aria-label={menuOpen ? "Chiudi il menu" : "Apri il menu"}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
            >
              <Icon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>

        {searchOpen ? (
          <div className="header-panel" id="ricerca-rapida">
            <form className="container header-search" onSubmit={submitSearch} role="search">
              <label htmlFor="ricerca-rapida-campo" className="sr-only">
                Cerca una parola in griko o in italiano
              </label>
              <Icon name="search" size={20} />
              <input
                id="ricerca-rapida-campo"
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Cerca una parola in griko o in italiano…"
                autoComplete="off"
              />
              <button type="submit" className="btn btn-primary">Cerca nel dizionario</button>
            </form>
          </div>
        ) : null}

        {menuOpen ? (
          <div className="header-panel mobile-menu" id="menu-mobile">
            <nav className="container" aria-label="Menu">
              <ul className="mobile-menu-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`mobile-menu-link ${isActive(item.href) ? "active" : ""}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mobile-menu-label"><FixedLabel>{item.label}</FixedLabel></span>
                      <span className="mobile-menu-hint">{item.hint}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mobile-menu-secondary">
                <Link href="/" onClick={() => setMenuOpen(false)}><FixedLabel>Home</FixedLabel></Link>
                {SECONDARY_ITEMS.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      <main className="site-main" id="contenuto">
        <div className="container">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <nav className="breadcrumbs" aria-label="Percorso">
              <ol>
                <li><Link href="/"><FixedLabel>Home</FixedLabel></Link></li>
                {breadcrumbs.map((crumb, index) => (
                  <li key={`${crumb.label}-${index}`}>
                    {crumb.href ? (
                      <Link href={crumb.href}><FixedLabel>{crumb.label}</FixedLabel></Link>
                    ) : (
                      <span aria-current="page"><FixedLabel>{crumb.label}</FixedLabel></span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          {children}
        </div>
      </main>

      <footer className="site-footer">
        <div className="meander" aria-hidden="true" />
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <div className="footer-brand">
                <GrikoLogo size={34} className="footer-brand-logo" />
                <span className="brand-title notranslate" translate="no">
                  griko<span className="brand-dot">.</span>online
                </span>
              </div>
              <p>
                Uno spazio digitale indipendente per documentare, ascoltare e studiare il griko,
                la lingua greca del Salento: un patrimonio tutelato dalla Legge 482/1999, vivo
                nelle voci e nelle memorie del territorio.
              </p>
            </div>

            <nav aria-label="Sezioni">
              <h2 className="footer-heading">Sezioni</h2>
              <ul className="footer-links">
                {[...NAV_ITEMS, ...SECONDARY_ITEMS].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}><FixedLabel>{item.label}</FixedLabel></Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="I nove comuni">
              <h2 className="footer-heading">I nove comuni</h2>
              <ul className="footer-links footer-comuni">
                {COMUNI.map((comune) => (
                  <li key={comune.id}>
                    <Link href={`/esplora#${comune.id}`}>
                      {comune.nome} <em className="notranslate" translate="no">{comune.griko}</em>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="footer-heading">Origine dei dati</h2>
              <p className="footer-note">
                I dati e le trascrizioni sono tratti dai corsi didattici aperti di Daniele Palma e Carmine Greco.
                Le trascrizioni e i lemmi sono in fase di documentazione e revisione linguistica collaborativa.
              </p>
              <Link href="/il-progetto" className="text-link">
                Come nasce il progetto <Icon name="arrow" size={15} />
              </Link>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} griko.online · Portale per la tutela e la valorizzazione del patrimonio linguistico griko.
              Contenuti rilasciati nel rispetto delle fonti territoriali e della cultura salentina.
            </p>
            <button
              type="button"
              className="footer-cookie-btn"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new Event("open-cookie-banner"));
                }
              }}
            >
              Preferenze cookie e privacy
            </button>
          </div>
        </div>
      </footer>

      <CookieBanner />
    </div>
  );
}
