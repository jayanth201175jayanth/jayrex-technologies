import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { audioEngine } from "@/lib/audioEngine";

export type SoundName =
  | "buttonClick"
  | "navHover"
  | "sectionTransition"
  | "cardHover"
  | "portfolioReveal"
  | "portfolioActivation"
  | "formFocus"
  | "formSuccess"
  | "emailClick"
  | "whatsAppClick";

interface AudioCtx {
  soundEnabled: boolean;
  toggleSound: () => void;
  play: (sound: SoundName) => void;
}

const AudioContext = createContext<AudioCtx | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("jx-sound");
      return saved !== null ? saved === "true" : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    audioEngine.setEnabled(soundEnabled);
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      audioEngine.setEnabled(next);
      try {
        localStorage.setItem("jx-sound", String(next));
      } catch {}
      return next;
    });
  }, []);

  const play = useCallback(
    async (sound: SoundName) => {
      if (!soundEnabled) return;
      try {
        await audioEngine.resume();
        switch (sound) {
          case "buttonClick":
            audioEngine.playButtonClick();
            break;
          case "navHover":
            audioEngine.playNavHover();
            break;
          case "sectionTransition":
            audioEngine.playSectionTransition();
            break;
          case "cardHover":
            audioEngine.playCardHover();
            break;
          case "portfolioReveal":
            audioEngine.playPortfolioReveal();
            break;
          case "portfolioActivation":
            audioEngine.playPortfolioActivation();
            break;
          case "formFocus":
            audioEngine.playFormFocus();
            break;
          case "formSuccess":
            audioEngine.playFormSuccess();
            break;
          case "emailClick":
            audioEngine.playEmailClick();
            break;
          case "whatsAppClick":
            audioEngine.playWhatsAppClick();
            break;
        }
      } catch {
        // Audio failed silently — never crash the UI
      }
    },
    [soundEnabled]
  );

  return (
    <AudioContext.Provider value={{ soundEnabled, toggleSound, play }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
