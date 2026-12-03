import { useCallback, useEffect, useRef, useState } from "react";

export type MusicStatus = "idle" | "loading" | "playing" | "paused" | "blocked" | "error";

/** Start playback synchronously inside the card-opening tap to keep mobile autoplay permission. */
export function useCardMusic() {
  const [status, setStatus] = useState<MusicStatus>("idle");
  const statusRef = useRef<MusicStatus>("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wantedRef = useRef(false);
  const mountedRef = useRef(false);
  const requestRef = useRef(0);

  const updateStatus = useCallback((next: MusicStatus) => {
    statusRef.current = next;
    if (mountedRef.current) setStatus(next);
  }, []);

  const getAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio("/audio/baba-birthday-loop.wav");
    audio.preload = "none";
    audio.loop = true;
    audio.volume = 0.36;
    audio.onplaying = () => {
      if (wantedRef.current && !document.hidden) updateStatus("playing");
      else audio.pause();
    };
    audio.onpause = () => {
      if (statusRef.current === "playing") updateStatus("paused");
    };
    audio.onerror = () => updateStatus("error");
    audioRef.current = audio;
    return audio;
  }, [updateStatus]);

  const play = useCallback(() => {
    if (!wantedRef.current || document.hidden) return;
    const audio = getAudio();
    const request = ++requestRef.current;
    updateStatus("loading");
    const attempt = audio.play();
    void attempt
      .then(() => {
        if (!mountedRef.current || audioRef.current !== audio) return;
        if (!wantedRef.current || document.hidden) {
          audio.pause();
          return;
        }
        if (request === requestRef.current && !audio.paused) updateStatus("playing");
      })
      .catch((error: unknown) => {
        if (!mountedRef.current || request !== requestRef.current || !wantedRef.current) return;
        const unsupported = error instanceof DOMException && error.name === "NotSupportedError";
        audio.pause();
        updateStatus(unsupported ? "error" : "blocked");
      });
  }, [getAudio, updateStatus]);

  const start = useCallback(() => {
    wantedRef.current = true;
    play();
  }, [play]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (wantedRef.current && (statusRef.current === "loading" || (audio && !audio.paused))) {
      wantedRef.current = false;
      ++requestRef.current;
      audio?.pause();
      updateStatus("paused");
    } else {
      start();
    }
  }, [start, updateStatus]);

  useEffect(() => {
    mountedRef.current = true;
    const onVisibilityChange = () => {
      if (document.hidden) {
        ++requestRef.current;
        audioRef.current?.pause();
        if (wantedRef.current) updateStatus("paused");
      } else if (wantedRef.current) {
        play();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      mountedRef.current = false;
      wantedRef.current = false;
      ++requestRef.current;
      document.removeEventListener("visibilitychange", onVisibilityChange);
      const audio = audioRef.current;
      if (audio) {
        audio.onplaying = null;
        audio.onpause = null;
        audio.onerror = null;
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        audioRef.current = null;
      }
    };
  }, [play, updateStatus]);

  return { start, isPlaying: status === "playing", toggle, status };
}

export function MusicToggle({
  isPlaying,
  onToggle,
  status = "idle",
}: {
  isPlaying: boolean;
  onToggle: () => void;
  status?: MusicStatus;
}) {
  const loading = status === "loading";
  const label = loading ? "正在加载音乐" : isPlaying ? "暂停背景音乐" : "播放背景音乐";
  const text = status === "blocked" || status === "error" ? "开音乐" : isPlaying ? "音乐中" : "音乐";

  return (
    <button
      className={`top-music-btn${isPlaying ? " is-playing" : ""}`}
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isPlaying}
      title={label}
    >
      <svg className="top-music-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 17V6l11-2v11M9 9l11-2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="6" cy="17.5" rx="3" ry="2.3" stroke="currentColor" strokeWidth="1.8" />
        <ellipse cx="17" cy="15.5" rx="3" ry="2.3" stroke="currentColor" strokeWidth="1.8" />
        {!isPlaying && !loading && (
          <path d="m3 3 18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
      <span>{text}</span>
      <span className="top-music-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
