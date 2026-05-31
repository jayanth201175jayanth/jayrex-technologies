import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { audioEngine } from "@/lib/audioEngine";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const isFirstVisit = !sessionStorage.getItem("jx-intro-played");

    const tryPlayIntro = async () => {
      if (!isFirstVisit) return;
      try {
        await audioEngine.resume();
        audioEngine.playLoadingIntro();
        sessionStorage.setItem("jx-intro-played", "1");
      } catch {
        // Browser blocked autoplay — will attempt on first interaction
        const playOnce = async () => {
          try {
            await audioEngine.resume();
            if (!sessionStorage.getItem("jx-intro-played")) {
              audioEngine.playLoadingIntro();
              sessionStorage.setItem("jx-intro-played", "1");
            }
          } catch {}
          document.removeEventListener("click", playOnce);
          document.removeEventListener("touchstart", playOnce);
          document.removeEventListener("keydown", playOnce);
        };
        document.addEventListener("click", playOnce, { once: true });
        document.addEventListener("touchstart", playOnce, { once: true });
        document.addEventListener("keydown", playOnce, { once: true });
      }
    };

    tryPlayIntro();

    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800);
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.15)_0%,transparent_50%)]" />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <img
                  src="/jx-logo.png"
                  alt="Jayrex Technologies Logo"
                  className="w-24 h-24 object-contain drop-shadow-[0_0_15px_rgba(201,168,76,0.5)]"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="overflow-hidden"
            >
              <h1 className="text-2xl md:text-3xl font-display font-bold tracking-[0.2em] text-white text-glow">
                JAYREX TECHNOLOGIES
              </h1>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
