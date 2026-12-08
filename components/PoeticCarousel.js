import { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "./Icon";
import defaultSlides from "../public/data/poetic_slides.json";

export default function PoeticCarousel({ slides = defaultSlides }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showGreekScript, setShowGreekScript] = useState(false);

  const total = slides ? slides.length : 0;

  // Avanzamento automatico, fermo se l'utente preferisce meno movimento.
  useEffect(() => {
    if (isPaused || isHovered || total < 2) return undefined;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused, isHovered, total]);

  if (total === 0) return null;

  const activeSlide = slides[current];
  const goTo = (idx) => setCurrent((idx + total) % total);

  return (
    <section
      className="verse-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-roledescription="carosello"
      aria-label="Versi della tradizione grika"
    >
      <div className="verse-card-media" aria-hidden="true">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`verse-slide ${idx === current ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.immagine_url})` }}
          />
        ))}
      </div>

      <div className="verse-card-top">
        <span className="verse-place">
          <Icon name="pin" size={14} /> {activeSlide.contesto_luogo}
        </span>
        {activeSlide.verso_griko_alfabeto ? (
          <button
            type="button"
            className="verse-script-btn"
            onClick={() => setShowGreekScript((prev) => !prev)}
            aria-pressed={showGreekScript}
            title="Alterna caratteri greci e grafia latina"
          >
            {showGreekScript ? "abc" : "αβγ"}
          </button>
        ) : null}
      </div>

      <div className="verse-card-body" aria-live="polite">
        <blockquote className="verse-griko notranslate" translate="no">
          <p lang={showGreekScript ? "el" : undefined}>
            {showGreekScript && activeSlide.verso_griko_alfabeto
              ? activeSlide.verso_griko_alfabeto
              : activeSlide.verso_griko}
          </p>
        </blockquote>
        <p className="verse-italian">{activeSlide.traduzione_italiano}</p>
        <p className="verse-credit">
          <strong>{activeSlide.titolo_canto}</strong>
          <span>{activeSlide.autore_origine}</span>
        </p>
      </div>

      <div className="verse-card-controls">
        <div className="verse-dots">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={`verse-dot ${idx === current ? "active" : ""}`}
              onClick={() => goTo(idx)}
              aria-label={`Verso ${idx + 1} di ${total}: ${slide.titolo_canto}`}
              aria-current={idx === current ? "true" : undefined}
            />
          ))}
        </div>
        <div className="verse-buttons">
          <button type="button" onClick={() => goTo(current - 1)} aria-label="Verso precedente">
            <Icon name="chevronLeft" size={18} />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Riprendi lo scorrimento automatico" : "Ferma lo scorrimento automatico"}
          >
            <Icon name={isPaused ? "play" : "pause"} size={16} />
          </button>
          <button type="button" onClick={() => goTo(current + 1)} aria-label="Verso successivo">
            <Icon name="chevronRight" size={18} />
          </button>
          <Link href="/ascolta" className="verse-listen">
            Ascolta i canti <Icon name="arrow" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
