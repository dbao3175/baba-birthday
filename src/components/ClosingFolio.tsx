import { RotateCcw } from "lucide-react";
import { CARD_META, CARD_PHOTOS, type CardPhoto } from "../data/cardContent";
import FloatingSticker from "./FloatingSticker";
import { CrownMini } from "./ImperialMotifs";

interface ClosingFolioProps {
  onSelectPhoto: (photo: CardPhoto) => void;
  onRefold: () => void;
}

export default function ClosingFolio({ onSelectPhoto, onRefold }: ClosingFolioProps) {
  return (
    <footer className="closing-folio">
      <FloatingSticker
        src="/stickers/butterfly-pup.webp"
        alt="飞蛾小狗贴纸"
        bubble="早点睡别熬夜哦～"
        className="section-buddy buddy-closing"
        bubbleAlign="right"
      />

      <button
        type="button"
        className="closing-avatar-btn"
        onClick={() => onSelectPhoto(CARD_PHOTOS.robe)}
        aria-label="查看大图：穿龙袍的饼子头像"
      >
        <span className="closing-avatar-crown" aria-hidden="true">
          <CrownMini />
        </span>
        <img
          src={CARD_PHOTOS.robe.src}
          alt={CARD_PHOTOS.robe.alt}
          width={CARD_PHOTOS.robe.width}
          height={CARD_PHOTOS.robe.height}
          loading="lazy"
          decoding="async"
        />
      </button>

      <p className="closing-title">{CARD_META.recipient}，生日快乐！</p>
      <p className="closing-wish">八方来财 · 暴富少加班 · 天天开心</p>

      <div className="closing-meta">
        <span>{CARD_META.sender} ({CARD_META.senderTag})</span>
        <span aria-hidden="true">·</span>
        <time dateTime={CARD_META.dateIso}>{CARD_META.dateDisplay}</time>
      </div>

      <button type="button" className="refold-btn" onClick={onRefold}>
        <RotateCcw size={14} aria-hidden="true" />
        再拆一次贺卡
      </button>
    </footer>
  );
}
