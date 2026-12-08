import { useEffect, useState } from "react";

// Etichette brevi che Google Translate sbaglia perché, isolate, sono ambigue:
// "Leggi" (leggere) diventa il plurale di "legge" ("Laws", "Lois", "Gesetze"),
// "Home" viene letto come la parola inglese per casa ("Maison", "Heim"),
// "Cerca" diventa "Near". Per queste etichette la traduzione automatica è
// disattivata e il testo giusto viene scelto in base alla lingua in cui
// Google ha tradotto la pagina (l'attributo lang di <html>).
// Le lingue sono quelle offerte dal selettore in GoogleTranslate.js;
// ogni altra etichetta passa invariata alla traduzione automatica.
const OVERRIDES = {
  Leggi: {
    en: "Read",
    fr: "Lire",
    de: "Lesen",
    es: "Leer",
    el: "Διάβασε",
    pt: "Ler",
    ru: "Читать",
    "zh-cn": "阅读",
    ja: "読む",
    ko: "읽기",
    ar: "اقرأ",
    sq: "Lexo",
    nl: "Lezen",
    pl: "Czytaj",
    tr: "Oku",
    ro: "Citește",
    sv: "Läs",
    uk: "Читати",
  },
  Home: {
    en: "Home",
    fr: "Accueil",
    de: "Startseite",
    es: "Inicio",
    el: "Αρχική",
    pt: "Início",
    ru: "Главная",
    "zh-cn": "首页",
    ja: "ホーム",
    ko: "홈",
    ar: "الرئيسية",
    sq: "Kreu",
    nl: "Home",
    pl: "Strona główna",
    tr: "Ana sayfa",
    ro: "Acasă",
    sv: "Startsida",
    uk: "Головна",
  },
  Cerca: {
    en: "Search",
    fr: "Rechercher",
    de: "Suchen",
    es: "Buscar",
    el: "Αναζήτηση",
    pt: "Pesquisar",
    ru: "Поиск",
    "zh-cn": "搜索",
    ja: "検索",
    ko: "검색",
    ar: "بحث",
    sq: "Kërko",
    nl: "Zoeken",
    pl: "Szukaj",
    tr: "Ara",
    ro: "Caută",
    sv: "Sök",
    uk: "Пошук",
  },
};

function pick(map, lang) {
  const code = String(lang || "").toLowerCase();
  return map[code] || map[code.split("-")[0]] || null;
}

function useDocumentLang() {
  const [lang, setLang] = useState("it");
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setLang(root.getAttribute("lang") || "it");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);
  return lang;
}

function Overridden({ label, map }) {
  const lang = useDocumentLang();
  return (
    <span className="notranslate" translate="no">
      {pick(map, lang) || label}
    </span>
  );
}

export default function FixedLabel({ children }) {
  const label = String(children);
  const map = OVERRIDES[label];
  if (!map) return label;
  return <Overridden label={label} map={map} />;
}
