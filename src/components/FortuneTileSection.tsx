import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { FORTUNE_SLIPS } from "../data/cardContent";
import FloatingSticker from "./FloatingSticker";

const COINS = ["八", "方", "来", "财"] as const;
const FULL_LUCK_TAPS = 8;

export default function FortuneTileSection() {
  const [slipIndex, setSlipIndex] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const [nudge, setNudge] = useState(0);
  const bagRef = useRef<number[]>([1, 2, 3, 4, 5]);

  const currentSlip = FORTUNE_SLIPS[slipIndex];
  const isFullLuck = tapCount >= FULL_LUCK_TAPS;

  function drawFortune() {
    if (bagRef.current.length === 0) {
      bagRef.current = FORTUNE_SLIPS.map((_, i) => i).filter((i) => i !== slipIndex);
    }
    const pick = Math.floor(Math.random() * bagRef.current.length);
    const [nextIndex] = bagRef.current.splice(pick, 1);

    setSlipIndex(nextIndex);
    setTapCount((c) => c + 1);
    setNudge((n) => n + 1);
  }

  return (
    <section className="card-block fortune-card" aria-labelledby="fortune-title">
      <div className="fortune-head-row">
        <FloatingSticker
          src="/stickers/white-lion.webp"
          alt="白狮子加油贴纸"
          bubble="八方来财暴富！"
          className="section-buddy buddy-fortune"
          bubbleAlign="left"
        />
        <div className="fortune-head-copy">
          <span className="block-eyebrow">八方来财</span>
          <h2 id="fortune-title">点一下“發”，接好运！</h2>
        </div>
      </div>

      <div className="fortune-body">
        <div className="fortune-left">
          <span className={`cake-badge${isFullLuck ? " is-full" : ""}`}>
            {isFullLuck ? "八方来财满格！" : "MAKE MORE MONEY"}
          </span>

          <motion.button
            type="button"
            className="mahjong-tile"
            onClick={drawFortune}
            whileTap={{ scale: 0.93, y: 4 }}
            animate={{ rotate: nudge % 2 === 0 ? -1.5 : 1.5 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
            aria-label="点击麻将牌發，抽一条生日好运签"
          >
            <span className="mahjong-char">發</span>
            <span className="mahjong-hint">点我来财</span>
          </motion.button>

          <div className="coin-row" aria-label="八方来财进度">
            {COINS.map((char, idx) => (
              <span key={char} className={`coin-dot${tapCount > idx * 2 ? " is-lit" : ""}`}>
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="fortune-right">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentSlip.id}-${tapCount}`}
              className={`slip-box${isFullLuck ? " is-golden" : ""}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              aria-live="polite"
            >
              <span className="slip-rank">{currentSlip.rank}</span>
              <p className="slip-wish">{currentSlip.wish}</p>
            </motion.div>
          </AnimatePresence>

          <div className="fortune-foot-row">
            <button type="button" className="soft-action-btn" onClick={drawFortune}>
              再摸一次
            </button>
            <span className="luck-count">
              {tapCount === 0
                ? "摸一摸试试手气"
                : isFullLuck
                  ? `聚财 × ${tapCount} · 必暴富！`
                  : `聚财 × ${tapCount} / ${FULL_LUCK_TAPS}`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
