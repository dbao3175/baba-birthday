import { Sparkles } from "lucide-react";
import { CARD_META } from "../data/cardContent";
import FloatingSticker from "./FloatingSticker";
import { PawMark } from "./ImperialMotifs";

interface CardCoverProps {
  isOpening: boolean;
  onOpen: () => void;
}

export default function CardCover({ isOpening, onOpen }: CardCoverProps) {
  return (
    <main className={`cover-stage${isOpening ? " is-opening" : ""}`}>
      <div className="cover-scene">
        {/* Animated floating furry stickers outside the cover card */}
        <div className="cover-orbit-top" aria-label="外围毛茸茸贴纸">
          <FloatingSticker
            src="/stickers/long-bao-pup.webp"
            alt="龙袍小狗"
            bubble="请安汪！"
            className="orbit-sticker orbit-tl"
            bubbleAlign="left"
          />
          <FloatingSticker
            src="/stickers/friends-pose.webp"
            alt="小狗和小熊猫贴贴"
            bubble="生日快乐呀！"
            className="orbit-sticker orbit-tr"
            bubbleAlign="right"
          />
        </div>

        <button
          className="card-cover"
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          aria-label="拆开送给爸爸的生日贺卡"
        >
          <span className="cover-frame" aria-hidden="true" />
          <span className="cover-ribbon" aria-hidden="true">發</span>
          <span className="cover-halo" aria-hidden="true" />

          <span className="cover-date">{CARD_META.dateDisplay}</span>

          <span className="cover-cutout-stage" aria-hidden="true">
            <span className="cover-spark cover-spark-1">✦</span>
            <span className="cover-spark cover-spark-2">✦</span>
            <img
              src="/photos/baba-cover-cutout.webp"
              alt=""
              className="cover-cutout-img"
              draggable={false}
            />
          </span>

          <span className="cover-title">
            <strong>{CARD_META.recipient}生日快乐</strong>
            <small>致戴皇冠的小熊猫 · {CARD_META.nick}</small>
          </span>

          <span className="cover-pill">
            <PawMark className="cover-pill-paw" />
            拆开贺卡
            <Sparkles size={14} aria-hidden="true" />
          </span>

          <span className="cover-from">来自{CARD_META.sender} ({CARD_META.senderTag}) · 拆开附生日轻音乐</span>
        </button>

        <div className="cover-orbit-bottom" aria-label="外围毛茸茸贴纸">
          <FloatingSticker
            src="/stickers/butterfly-pup.webp"
            alt="飞蛾小狗"
            bubble="少加班哦～"
            className="orbit-sticker orbit-bl"
            bubbleAlign="left"
          />
          <FloatingSticker
            src="/stickers/white-lion.webp"
            alt="白狮子加油"
            bubble="八方来财！"
            className="orbit-sticker orbit-br"
            bubbleAlign="right"
          />
        </div>
      </div>
    </main>
  );
}
