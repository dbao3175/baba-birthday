import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";
import { CARD_PHOTOS, type CardPhoto } from "../data/cardContent";

const GALLERY: CardPhoto[] = [CARD_PHOTOS.crown, CARD_PHOTOS.cake, CARD_PHOTOS.robe];

interface PhotoLightboxProps {
  photo: CardPhoto | null;
  onClose: () => void;
  onChangePhoto: (photo: CardPhoto) => void;
}

export default function PhotoLightbox({ photo, onClose, onChangePhoto }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      const idx = GALLERY.findIndex((item) => item.id === photo.id);
      if (event.key === "ArrowRight") {
        onChangePhoto(GALLERY[(idx + 1) % GALLERY.length]);
      } else if (event.key === "ArrowLeft") {
        onChangePhoto(GALLERY[(idx - 1 + GALLERY.length) % GALLERY.length]);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [photo, onClose, onChangePhoto]);

  const activeIndex = photo ? GALLERY.findIndex((item) => item.id === photo.id) : -1;

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-sheet"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="关闭大图"
            >
              <X size={20} />
            </button>

            <div className="lightbox-frame">
              <img src={photo.src} alt={photo.alt} />
            </div>

            <div className="lightbox-bar">
              <strong>{photo.caption}</strong>
              <div className="lightbox-nav">
                <button
                  type="button"
                  onClick={() => onChangePhoto(GALLERY[(activeIndex - 1 + GALLERY.length) % GALLERY.length])}
                  aria-label="上一张"
                >
                  <ChevronLeft size={18} />
                </button>
                <span>
                  {activeIndex + 1} / {GALLERY.length}
                </span>
                <button
                  type="button"
                  onClick={() => onChangePhoto(GALLERY[(activeIndex + 1) % GALLERY.length])}
                  aria-label="下一张"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
