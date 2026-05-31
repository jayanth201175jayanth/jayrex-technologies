import { useContext } from "react";
import { SoundContext } from "@/contexts/AudioContext";

export function useAudio() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
