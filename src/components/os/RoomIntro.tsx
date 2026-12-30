"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Disc3, Laptop, MapPin } from "lucide-react";
import { Language } from "@/types/portfolio";
import { Desk3DScene } from "./Desk3DScene";
import { WallItemsOverlay } from "./WallItemsOverlay";
import { TapePlayer } from "./TapePlayer";
import { useMusic } from "./MusicContext";

interface RoomIntroProps {
  lang: Language;
  onEnterLaptop: () => void;
  onToggleLang: () => void;
}

export function RoomIntro({
  lang,
  onEnterLaptop,
  onToggleLang,
}: RoomIntroProps) {
  const [isZooming, setIsZooming] = useState(false);
  const [tapeOpen, setTapeOpen] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const { isPlaying } = useMusic();

  const triggerEnter = () => {
    if (isZooming) return;
    setIsZooming(true);
    setTimeout(() => {
      onEnterLaptop();
    }, 650);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isZooming ? 0 : 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[100dvh] w-screen overflow-hidden bg-[#14110E] text-[#F3EFE6] select-none"
    >
      {/* Top Minimal Bar */}
      <div className="fixed top-0 inset-x-0 z-30 flex items-center justify-between px-5 sm:px-8 py-4 pointer-events-none">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8B888] pointer-events-auto">
          Surabaya · ITS · RPL &apos;24
        </span>
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setTapeOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded border border-[#3E352B] bg-[#211C17]/85 text-[#D8B888] hover:border-[#D8B888] transition-colors cursor-pointer"
          >
            <Disc3 className="w-3.5 h-3.5" />
            Tape
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className="font-mono text-[11px] px-2.5 py-1 rounded border border-[#3E352B] bg-[#211C17]/85 text-[#E5DEC9] hover:border-[#D8B888] transition-colors cursor-pointer"
          >
            {lang === "id" ? "ID / EN" : "EN / ID"}
          </button>
        </div>
      </div>

      {/* Interactive Wall Stickers & Polaroids */}
      {!isZooming && <WallItemsOverlay lang={lang} />}

      {/* True 3D Three.js Bedroom Desk */}
      <div className="absolute inset-0 z-20">
        <Desk3DScene
          lang={lang}
          isZooming={isZooming}
          isMusicPlaying={isPlaying}
          onClickLaptop={triggerEnter}
          onClickTape={() => setTapeOpen(true)}
          onHoverObject={setHoverLabel}
        />
      </div>

      {/* Bottom Interactive Status & Fallback Enter Button */}
      <div className="fixed bottom-4 inset-x-0 z-30 px-6 flex flex-col items-center gap-2 pointer-events-none">
        <p className="font-mono text-xs text-[#D8B888] bg-[#14110E]/80 px-3 py-1 rounded-full border border-[#3A3026]">
          {hoverLabel ??
            (lang === "id"
              ? "Klik laptop untuk masuk · Klik tape untuk musik · Klik tempelan dinding"
              : "Click laptop to enter · Click tape for music · Click wall notes")}
        </p>
        <div className="flex items-center gap-4 text-[11px] font-mono text-[#A89F91] pointer-events-auto">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3" /> ITS Surabaya
          </span>
          <button
            type="button"
            onClick={triggerEnter}
            className="inline-flex items-center gap-1 text-[#93A8FF] hover:underline cursor-pointer"
          >
            <Laptop className="w-3 h-3" />
            {lang === "id" ? "Buka ZiyadOS" : "Open ZiyadOS"}
          </button>
        </div>
      </div>

      {/* Interactive 90s / Lo-Fi / Sal Priadi Tape Player */}
      <TapePlayer
        isOpen={tapeOpen}
        lang={lang}
        onClose={() => setTapeOpen(false)}
      />
    </motion.div>
  );
}
