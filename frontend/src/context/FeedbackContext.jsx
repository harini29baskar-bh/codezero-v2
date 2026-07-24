import confetti from "canvas-confetti";
import { createContext, useCallback, useContext, useRef, useState } from "react";

const FeedbackContext = createContext(null);
let toastId = 0;

export function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const notify = useCallback((msg, tone = "default") => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, msg, tone }]);
    timers.current[id] = setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
      delete timers.current[id];
    }, 3200);
  }, []);

  const burst = useCallback((intensity = "small") => {
    const base = {
      spread: intensity === "big" ? 100 : 60,
      startVelocity: intensity === "big" ? 55 : 35,
      origin: { y: 0.7 },
      colors: ["#F2B705", "#2FD9C4", "#3DD68C", "#FB6F7C"],
    };
    confetti({ ...base, particleCount: intensity === "big" ? 140 : 50 });
    if (intensity === "big") {
      setTimeout(
        () => confetti({ ...base, particleCount: 80, origin: { x: 0.2, y: 0.6 } }),
        150,
      );
      setTimeout(
        () => confetti({ ...base, particleCount: 80, origin: { x: 0.8, y: 0.6 } }),
        300,
      );
    }
  }, []);

  return (
    <FeedbackContext.Provider value={{ notify, burst, toasts }}>
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext);
  if (!ctx) throw new Error("useFeedback must be used within FeedbackProvider");
  return ctx;
}
