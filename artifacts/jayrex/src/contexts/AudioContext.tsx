import {
  createContext,
  useCallback,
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

export interface SoundContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  play: (sound: SoundName) => void;
}

export const SoundContext = createContext<SoundContextType | null>(null);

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
          case "buttonClick": audioEngine.playButtonClick(); break;
          case "navHover": audioEngine.playNavHover(); break;
          case "sectionTransition": audioEngine.playSectionTransition(); break;
          case "cardHover": audioEngine.playCardHover(); break;
          case "portfolioReveal": audioEngine.playPortfolioReveal(); break;
          case "portfolioActivation": audioEngine.playPortfolioActivation(); break;
          case "formFocus": audioEngine.playFormFocus(); break;
          case "formSuccess": audioEngine.playFormSuccess(); break;
          case "emailClick": audioEngine.playEmailClick(); break;
          case "whatsAppClick": audioEngine.playWhatsAppClick(); break;
        }
      } catch {
        // Silently ignore audio errors
      }
    },
    [soundEnabled]
  );

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, play }}>
      {children}
    </SoundContext.Provider>
  );
}
