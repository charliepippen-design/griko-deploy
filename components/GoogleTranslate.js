import { useEffect, useRef } from "react";

// Lingue proposte nel menu. L'italiano resta la lingua sorgente.
const INCLUDED_LANGUAGES =
  "en,fr,de,es,el,pt,ru,zh-CN,ja,ko,ar,sq,nl,pl,tr,ro,sv,uk";

let domPatched = false;

// Google Translate riscrive il DOM avvolgendo i nodi di testo in <font>,
// fuori dal controllo di React. Quando React prova poi a rimuovere/spostare
// quegli stessi nodi (es. chiudendo un filtro o un pannello) il DOM reale
// non corrisponde più a quello atteso e il browser lancia
// "Failed to execute 'removeChild'/'insertBefore' on 'Node'", che crasha
// la pagina. La patch è quella standard adottata per questo conflitto noto
// tra Google Translate e le librerie a Virtual DOM (React/Vue): se il nodo
// da rimuovere/spostare non è più figlio del genitore atteso, l'operazione
// viene ignorata invece di far esplodere l'eccezione.
function patchDomForGoogleTranslate() {
  if (domPatched || typeof Node === "undefined") return;
  domPatched = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) {
      return child;
    }
    return originalRemoveChild.apply(this, arguments);
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.apply(this, arguments);
  };
}

// Il widget vive in un nodo creato una sola volta, fuori da React.
// L'intestazione viene rimontata a ogni cambio di pagina: se il contenitore
// fosse un elemento React, Google non lo riempirebbe una seconda volta e il
// selettore sparirebbe dopo il primo clic su un link interno. Così invece
// lo stesso nodo, già inizializzato, viene riagganciato alla nuova intestazione.
let host = null;
let initialised = false;

function getHost() {
  if (!host) {
    host = document.createElement("div");
    host.id = "google_translate_element";
  }
  return host;
}

function init() {
  if (initialised) return;
  if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) return;
  if (!document.getElementById("google_translate_element")) return;
  initialised = true;
  new window.google.translate.TranslateElement(
    {
      pageLanguage: "it",
      includedLanguages: INCLUDED_LANGUAGES,
      layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
      autoDisplay: false,
    },
    "google_translate_element"
  );
}

export default function GoogleTranslate() {
  const slotRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !slotRef.current) return undefined;
    patchDomForGoogleTranslate();

    const node = getHost();
    slotRef.current.appendChild(node);

    // Se lo script è già arrivato ma il nodo non era in pagina, si inizializza ora.
    init();

    if (!initialised) {
      window.googleTranslateElementInit = init;
      if (!document.getElementById("google-translate-script")) {
        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      if (node.parentNode) node.parentNode.removeChild(node);
    };
  }, []);

  return (
    <div
      ref={slotRef}
      className="google-translate-widget notranslate"
      translate="no"
      aria-label="Traduci il sito in un'altra lingua (Google Translate)"
    />
  );
}
