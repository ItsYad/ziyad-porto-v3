"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  Disc3,
  FileUser,
  Image as ImageIcon,
  LogOut,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { Language, Theme } from "@/types/portfolio";
import {
  WORKSPACE_WINDOWS,
  WindowId,
  WindowRuntimeState,
} from "@/components/os/osTypes";
import { MusicProvider } from "@/components/os/MusicContext";
import { RoomIntro } from "@/components/os/RoomIntro";
import { OSWindow } from "@/components/os/OSWindow";
import { MacMenuBar } from "@/components/os/Taskbar";
import { MobileOS } from "@/components/os/MobileOS";
import { TapePlayer } from "@/components/os/TapePlayer";
import { CommandPalette } from "@/components/os/CommandPalette";
import { OverviewApp } from "@/components/apps/OverviewApp";
import { ProjectsApp } from "@/components/apps/ProjectsApp";
import { LeadershipApp } from "@/components/apps/LeadershipApp";
import { CredentialsApp } from "@/components/apps/CredentialsApp";
import { GalleryApp } from "@/components/apps/GalleryApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { playKeyTypeSound, playMouseClickSound } from "@/lib/soundEffects";
import { asset } from "@/lib/assetPath";

const INITIAL_WINDOWS: Record<WindowId, WindowRuntimeState> = {
  overview: {
    id: "overview",
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 20,
  },
  projects: {
    id: "projects",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
  },
  leadership: {
    id: "leadership",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
  },
  credentials: {
    id: "credentials",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
  },
  gallery: {
    id: "gallery",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
  },
  contact: {
    id: "contact",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
  },
};

const DOCK_ICONS: Record<
  WindowId,
  {
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    shortLabel: { id: string; en: string };
    hoverAnim: { rotate?: number; scale?: number; y?: number };
  }
> = {
  overview: {
    icon: FileUser,
    color: "bg-[#2447E5] text-white",
    shortLabel: { id: "Profil", en: "Overview" },
    hoverAnim: { y: -8, scale: 1.12, rotate: -3 },
  },
  projects: {
    icon: Code2,
    color: "bg-[#151817] text-white",
    shortLabel: { id: "Proyek", en: "Projects" },
    hoverAnim: { y: -8, scale: 1.12, rotate: 4 },
  },
  leadership: {
    icon: Briefcase,
    color: "bg-[#B7791F] text-white",
    shortLabel: { id: "Organisasi", en: "Leadership" },
    hoverAnim: { y: -8, scale: 1.12, rotate: -4 },
  },
  credentials: {
    icon: Award,
    color: "bg-[#2F855A] text-white",
    shortLabel: { id: "Sertifikat", en: "Awards" },
    hoverAnim: { y: -8, scale: 1.15, rotate: 5 },
  },
  gallery: {
    icon: ImageIcon,
    color: "bg-[#805AD5] text-white",
    shortLabel: { id: "Galeri", en: "Gallery" },
    hoverAnim: { y: -8, scale: 1.12, rotate: -3 },
  },
  contact: {
    icon: Terminal,
    color: "bg-[#4A5568] text-white",
    shortLabel: { id: "Kontak", en: "Contact" },
    hoverAnim: { y: -8, scale: 1.12, rotate: 3 },
  },
};

function WorkspaceContent() {
  const [hasEntered, setHasEntered] = useState(false);
  const [lang, setLang] = useState<Language>("id");
  const [theme, setTheme] = useState<Theme>("light");
  const [windows, setWindows] =
    useState<Record<WindowId, WindowRuntimeState>>(INITIAL_WINDOWS);
  const [activeId, setActiveId] = useState<WindowId | null>("overview");
  const [topZ, setTopZ] = useState<number>(21);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileApp, setMobileApp] = useState<WindowId | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [theme]);

  // Global Ctrl+K / Cmd+K, Enter (from Room), Escape, AND Laptop Typing & Click Sounds
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!hasEntered && e.key === "Enter") {
        setHasEntered(true);
        return;
      }
      if (hasEntered && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        playKeyTypeSound();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };

    const onPointerDown = () => {
      if (hasEntered) {
        playMouseClickSound();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [hasEntered]);

  const focusWindow = useCallback(
    (id: WindowId) => {
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setActiveId(id);
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
    },
    [topZ]
  );

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMaximized: false },
    }));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
  }, []);

  const toggleMaximize = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized },
    }));
  }, []);

  const renderApp = (id: WindowId) => {
    switch (id) {
      case "overview":
        return <OverviewApp lang={lang} onOpenWindow={focusWindow} />;
      case "projects":
        return <ProjectsApp lang={lang} />;
      case "leadership":
        return <LeadershipApp lang={lang} />;
      case "credentials":
        return <CredentialsApp lang={lang} />;
      case "gallery":
        return <GalleryApp lang={lang} />;
      case "contact":
        return <ContactApp lang={lang} />;
    }
  };

  if (!hasEntered) {
    return (
      <RoomIntro
        lang={lang}
        onEnterLaptop={() => setHasEntered(true)}
        onToggleLang={() => setLang((l) => (l === "id" ? "en" : "id"))}
      />
    );
  }

  if (isMobile) {
    return (
      <>
        <MobileOS
          lang={lang}
          theme={theme}
          activeApp={mobileApp}
          onSelectApp={setMobileApp}
          onToggleLang={() => setLang((l) => (l === "id" ? "en" : "id"))}
          onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
          onOpenPlayer={() => setPlayerOpen(true)}
          onExitToRoom={() => setHasEntered(false)}
          renderApp={renderApp}
        />
        <TapePlayer
          isOpen={playerOpen}
          lang={lang}
          onClose={() => setPlayerOpen(false)}
        />
      </>
    );
  }

  const activeConfig = WORKSPACE_WINDOWS.find((w) => w.id === activeId);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="h-[100dvh] w-screen bg-[#151412] md:p-3 flex flex-col overflow-hidden"
    >
      {/* MacBook Aluminum Screen Bezel Frame */}
      <div className="relative flex-1 flex flex-col overflow-hidden md:rounded-xl md:border md:border-[#3A3C40] bg-[var(--bg)] text-[var(--text-primary)] laptop-cursor shadow-[0_25px_70px_rgba(0,0,0,0.7)]">
        {/* Webcam Strip */}
        <div className="hidden md:flex h-4 bg-[#111214] items-center justify-center shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2C2E32]" />
        </div>

        {/* macOS Top Menu Bar */}
        <MacMenuBar
          lang={lang}
          theme={theme}
          activeAppName={activeConfig ? activeConfig.fileName : "Finder"}
          onToggleLang={() => setLang((l) => (l === "id" ? "en" : "id"))}
          onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
          onOpenCommandPalette={() => setCmdOpen(true)}
          onToggleMusicPlayer={() => setPlayerOpen((p) => !p)}
          onOpenWindow={focusWindow}
          onShowGuide={() => setGuideOpen(true)}
          onExitToRoom={() => setHasEntered(false)}
        />

        {/* Desktop Wallpaper & Windows */}
        <main
          ref={canvasRef}
          style={{ backgroundImage: `url('${asset("/images/wallpaper-mac.jpg")}')` }}
          className="relative flex-1 bg-cover bg-center overflow-hidden"
        >
          {/* Wallpaper scrim adjusted for Light/Dark Mode */}
          <div
            className={`absolute inset-0 pointer-events-none transition-colors duration-300 ${
              theme === "dark" ? "bg-black/45" : "bg-black/15"
            }`}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none px-6 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/85 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
              {lang === "id"
                ? "ZiyadOS · Pilih aplikasi di Dock bawah atau tekan Ctrl+K"
                : "ZiyadOS · Pick an app from the Dock below or press Ctrl+K"}
            </p>
            <h2 className="font-display italic text-4xl sm:text-6xl text-white/75 drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)] mt-2">
              Ziyad Raziq
            </h2>
          </div>

          <AnimatePresence>
            {WORKSPACE_WINDOWS.map((config) => (
              <OSWindow
                key={config.id}
                config={config}
                runtime={windows[config.id]}
                isActive={activeId === config.id}
                lang={lang}
                dragConstraintsRef={canvasRef}
                onFocus={focusWindow}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onToggleMaximize={toggleMaximize}
              >
                {renderApp(config.id)}
              </OSWindow>
            ))}
          </AnimatePresence>

          {/* Non-intrusive Initial Usage Guide Toast */}
          <AnimatePresence>
            {guideOpen && (
              <motion.aside
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-10 sm:top-14 right-3 sm:right-5 z-30 w-[min(288px,calc(100vw-24px))] rounded-xl bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border)] shadow-lg p-3.5 text-xs"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] font-semibold">
                    <Sparkles className="w-3 h-3" />
                    {lang === "id" ? "Panduan Singkat" : "Quick Guide"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuideOpen(false)}
                    aria-label="Dismiss guide"
                    className="p-0.5 rounded hover:bg-[var(--bg)] text-[var(--text-secondary)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <ul className="space-y-1 text-[11px] text-[var(--text-secondary)] leading-snug">
                  <li>
                    •{" "}
                    {lang === "id"
                      ? "Klik ikon berlabel di Dock bawah untuk membuka aplikasi."
                      : "Click labeled icons in the bottom Dock to open apps."}
                  </li>
                  <li>
                    •{" "}
                    {lang === "id"
                      ? "Geser judul jendela untuk pindah, atau tekan Ctrl+K."
                      : "Drag window title bars to move, or press Ctrl+K."}
                  </li>
                  <li>
                    •{" "}
                    {lang === "id"
                      ? "Atur musik & menit playback dari Menu Bar atas."
                      : "Control music & playback seekbar from the top Menu Bar."}
                  </li>
                </ul>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* macOS Bottom Glass Dock centered cleanly at bottom */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 w-fit max-w-[95vw]">
            <div className="flex items-end gap-2 sm:gap-3 px-4 py-2 rounded-2xl bg-[var(--surface)]/88 backdrop-blur-md border border-[var(--border)] shadow-[0_14px_35px_rgba(0,0,0,0.22)] overflow-x-auto no-scrollbar">
              {WORKSPACE_WINDOWS.map((win) => {
                const { icon: Icon, color, shortLabel, hoverAnim } = DOCK_ICONS[win.id];
                const isOpen = windows[win.id].isOpen;
                return (
                  <motion.button
                    key={win.id}
                    type="button"
                    onClick={() => focusWindow(win.id)}
                    whileHover={hoverAnim}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                    title={win.title[lang]}
                    className="group relative flex flex-col items-center shrink-0 cursor-pointer"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-md`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] font-medium text-[var(--text-primary)] mt-1 whitespace-nowrap">
                      {shortLabel[lang]}
                    </span>
                    {isOpen && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-0.5" />
                    )}
                  </motion.button>
                );
              })}

              <span className="w-[1px] h-9 bg-[var(--border)] mx-0.5 self-center shrink-0" />

              {/* Music Player Dock Icon */}
              <motion.button
                type="button"
                onClick={() => setPlayerOpen((p) => !p)}
                whileHover={{ y: -8, scale: 1.12, rotate: 12 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                title={lang === "id" ? "Pemutar Musik & Kaset" : "Music & Tape Player"}
                className="flex flex-col items-center shrink-0 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D8B888] text-[#181512] flex items-center justify-center shadow-md">
                  <Disc3 className="w-5 h-5" />
                </div>
                <span className="font-mono text-[10px] font-medium text-[var(--text-primary)] mt-1 whitespace-nowrap">
                  {lang === "id" ? "Musik" : "Music"}
                </span>
              </motion.button>

              {/* Exit Back to 3D Desk Room */}
              <motion.button
                type="button"
                onClick={() => setHasEntered(false)}
                whileHover={{ y: -8, scale: 1.12, rotate: -6 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                title={lang === "id" ? "Kembali ke Meja 3D" : "Back to 3D Desk"}
                className="flex flex-col items-center shrink-0 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] flex items-center justify-center shadow-sm">
                  <LogOut className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] font-medium text-[var(--text-primary)] mt-1 whitespace-nowrap">
                  {lang === "id" ? "Meja 3D" : "3D Desk"}
                </span>
              </motion.button>
            </div>
          </div>
        </main>
      </div>

      {/* Persistent Music Player Popup inside Laptop OS */}
      <TapePlayer
        isOpen={playerOpen}
        lang={lang}
        onClose={() => setPlayerOpen(false)}
      />

      <CommandPalette
        isOpen={cmdOpen}
        lang={lang}
        theme={theme}
        onClose={() => setCmdOpen(false)}
        onOpenWindow={focusWindow}
        onToggleLang={() => setLang((l) => (l === "id" ? "en" : "id"))}
        onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
      />
    </motion.div>
  );
}

export default function EditorialWorkspacePage() {
  return (
    <MusicProvider>
      <WorkspaceContent />
    </MusicProvider>
  );
}
