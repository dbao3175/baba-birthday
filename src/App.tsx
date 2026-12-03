import { useEffect, useRef, useState } from "react";
import BirthdayAlbumCard from "./components/BirthdayAlbumCard";
import CardCover from "./components/CardCover";
import { MusicToggle, useCardMusic } from "./components/CardMusic";
import ClosingFolio from "./components/ClosingFolio";
import FestiveBackdrop from "./components/FestiveBackdrop";
import FortuneTileSection from "./components/FortuneTileSection";
import { PawMark } from "./components/ImperialMotifs";
import PhotoLightbox from "./components/PhotoLightbox";
import ShortNoteCard from "./components/ShortNoteCard";
import { CARD_META, type CardPhoto } from "./data/cardContent";

export default function App() {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const [activePhoto, setActivePhoto] = useState<CardPhoto | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const music = useCardMusic();

  useEffect(() => {
    if (phase !== "opening") return;
    const timer = window.setTimeout(() => setPhase("open"), 460);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "open") {
      window.scrollTo({ top: 0, behavior: "instant" });
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  function openCard() {
    music.start();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase(reduced ? "open" : "opening");
  }

  function refoldCard() {
    setActivePhoto(null);
    setPhase("closed");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <div className={`app-shell${phase === "open" ? " is-open" : ""}`}>
      <FestiveBackdrop />

      {phase !== "open" ? (
        <CardCover isOpening={phase === "opening"} onOpen={openCard} />
      ) : (
        <>
          <main className="card-deck">
            <header className="top-bar">
              <span className="top-bar-brand">
                <img
                  src="/favicon.svg"
                  alt=""
                  className="top-bar-logo"
                  width={24}
                  height={24}
                />
                致{CARD_META.nick}{CARD_META.recipient}
                <PawMark className="top-bar-paw" />
              </span>
              <div className="top-bar-right">
                <MusicToggle
                  isPlaying={music.isPlaying}
                  onToggle={music.toggle}
                  status={music.status}
                />
                <button type="button" className="top-bar-close" onClick={refoldCard}>
                  合上
                </button>
              </div>
            </header>

            <BirthdayAlbumCard headingRef={headingRef} onSelectPhoto={setActivePhoto} />
            <ShortNoteCard />
            <FortuneTileSection />
            <ClosingFolio onSelectPhoto={setActivePhoto} onRefold={refoldCard} />
          </main>

          <PhotoLightbox
            photo={activePhoto}
            onClose={() => setActivePhoto(null)}
            onChangePhoto={setActivePhoto}
          />
        </>
      )}
    </div>
  );
}
