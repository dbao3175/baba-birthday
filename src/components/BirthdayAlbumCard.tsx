import { ZoomIn } from "lucide-react";
import { CARD_PHOTOS, type CardPhoto } from "../data/cardContent";
import FloatingSticker from "./FloatingSticker";
import { CrownMini } from "./ImperialMotifs";

interface BirthdayAlbumCardProps {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onSelectPhoto: (photo: CardPhoto) => void;
}

const PHOTOS: CardPhoto[] = [CARD_PHOTOS.crown, CARD_PHOTOS.cake];

export default function BirthdayAlbumCard({ headingRef, onSelectPhoto }: BirthdayAlbumCardProps) {
  return (
    <section className="card-block album-card" aria-labelledby="card-heading">
      <div className="album-hero-row">
        <div className="album-hero-copy">
          <span className="pill-kicker">
            <CrownMini className="pill-kicker-icon" />
            12月2日 · 生辰快乐
          </span>
          <h1 id="card-heading" tabIndex={-1} ref={headingRef}>
            爸爸，生日快乐！
          </h1>
          <p className="album-subline">祝新的一岁八方来财，少加班 ✨</p>
        </div>

        <FloatingSticker
          src="/stickers/long-bao-pup.webp"
          alt="穿龙袍的小狗"
          bubble="穿龙袍超帅！"
          className="section-buddy buddy-hero"
          bubbleAlign="right"
        />
      </div>

      {/* Clean side-by-side or stacked full-frame Polaroid photos with zero overlap */}
      <div className="photo-pair">
        {PHOTOS.map((photo, index) => (
          <figure key={photo.id} className={`polaroid-card polaroid-card-${index + 1}`}>
            <button
              type="button"
              className="polaroid-media"
              onClick={() => onSelectPhoto(photo)}
              aria-label={`点击查看大图：${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                fetchPriority={index === 0 ? "high" : undefined}
                decoding="async"
              />
              <span className="polaroid-zoom" aria-hidden="true">
                <ZoomIn size={13} />
              </span>
            </button>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
