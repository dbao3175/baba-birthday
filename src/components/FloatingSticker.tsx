import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface FloatingStickerProps {
  src: string;
  alt: string;
  bubble: string;
  className?: string;
  defaultOpen?: boolean;
  bubbleAlign?: "center" | "left" | "right";
}

export default function FloatingSticker({
  src,
  alt,
  bubble,
  className = "",
  defaultOpen = false,
  bubbleAlign = "center",
}: FloatingStickerProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [wiggle, setWiggle] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleTap() {
    setWiggle((n) => n + 1);
    setOpen(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpen(false), 2600);
  }

  return (
    <motion.button
      type="button"
      className={`live-sticker ${className}`}
      onClick={handleTap}
      whileTap={{ scale: 0.9 }}
      animate={{ rotate: wiggle === 0 ? 0 : wiggle % 2 === 0 ? -5 : 5 }}
      transition={{ type: "spring", stiffness: 420, damping: 16 }}
      aria-label={`${alt}：${bubble}`}
    >
      <AnimatePresence>
        {open && (
          <motion.span
            className={`live-sticker-bubble live-sticker-bubble-${bubbleAlign}`}
            initial={{ opacity: 0, y: 8, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {bubble}
          </motion.span>
        )}
      </AnimatePresence>

      <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} />
    </motion.button>
  );
}
