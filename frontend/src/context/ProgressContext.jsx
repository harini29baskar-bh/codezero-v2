import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api } from "../api";
import { useAuth } from "./AuthContext";
import { useFeedback } from "./FeedbackContext";
import {
  buildDays,
  isPhaseUnlocked,
  statsFromCompleted,
  todayISO,
} from "../utils/progress";
import { PROBLEMS } from "../data/problems";
import { ACHIEVEMENTS, DAY_COMPLETE, ENCOURAGEMENTS, PHASE_COMPLETE } from "../data/messages";

const ProgressContext = createContext(null);
const ACHIEVE_KEY = (id) => `codezero:achievements:${id}`;

const EMPTY = { completed: {}, dates: [] };

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const { notify, burst } = useFeedback();
  const [state, setState] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const unlockedRef = useRef(new Set());
  const daysRef = useRef(buildDays());

  // Load this user's progress from the backend on login.
  useEffect(() => {
    let cancelled = false;
    if (!user) {
      setState(EMPTY);
      setReady(false);
      return;
    }

    unlockedRef.current = new Set(
      JSON.parse(localStorage.getItem(ACHIEVE_KEY(user.id)) || "[]"),
    );

    setReady(false);
    api
      .getProgress(user.id)
      .then((data) => {
        if (cancelled) return;
        setState({ completed: data.completed || {}, dates: data.dates || [] });
        setReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        notify("Couldn't load your progress — check your connection.", "error");
        setState(EMPTY);
        setReady(true);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function persist(next) {
    setState(next);
    if (!user) return;
    try {
      await api.saveProgress(next.completed, next.dates);
    } catch (e) {
      notify("Couldn't sync — check your connection.", "error");
    }
  }

  function checkAchievements(nextCompleted, nextDates) {
    const stats = statsFromCompleted(nextCompleted, nextDates);
    ACHIEVEMENTS.forEach((a) => {
      if (!unlockedRef.current.has(a.id) && a.check(stats)) {
        unlockedRef.current.add(a.id);
        notify(`${a.icon} Achievement unlocked: ${a.label}`, "achievement");
        burst("small");
      }
    });
    if (user) {
      localStorage.setItem(
        ACHIEVE_KEY(user.id),
        JSON.stringify(Array.from(unlockedRef.current)),
      );
    }
  }

  function toggleProblem(n) {
    const wasSolved = Boolean(state.completed[n]);
    const nextCompleted = { ...state.completed, [n]: !wasSolved };
    if (!nextCompleted[n]) delete nextCompleted[n];

    const today = todayISO();
    let nextDates = state.dates;
    if (!wasSolved) {
      nextDates = state.dates.includes(today) ? state.dates : [...state.dates, today];
    }

    const next = { completed: nextCompleted, dates: nextDates };
    persist(next);

    if (!wasSolved) {
      const day = daysRef.current.find((d) => d.probs.some((p) => p.n === n));
      const phaseId = PROBLEMS.find((p) => p.n === n)?.phaseId;
      const dayNowComplete =
        day && day.probs.every((p) => nextCompleted[p.n]);
      const phaseProbs = PROBLEMS.filter((p) => p.phaseId === phaseId);
      const phaseNowComplete =
        phaseProbs.length > 0 && phaseProbs.every((p) => nextCompleted[p.n]);

      if (phaseNowComplete) {
        notify(PHASE_COMPLETE[Math.floor(Math.random() * PHASE_COMPLETE.length)], "phase");
        burst("big");
      } else if (dayNowComplete) {
        notify(DAY_COMPLETE[Math.floor(Math.random() * DAY_COMPLETE.length)], "day");
        burst("small");
      } else {
        notify(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
      }
      checkAchievements(nextCompleted, nextDates);
    }
  }

  async function resetProgress() {
    setState(EMPTY);
    if (user) {
      unlockedRef.current = new Set();
      localStorage.removeItem(ACHIEVE_KEY(user.id));
      try {
        await api.resetProgress();
      } catch (e) {
        notify("Couldn't sync reset — check your connection.", "error");
      }
    }
  }

  const stats = useMemo(
    () => statsFromCompleted(state.completed, state.dates),
    [state],
  );

  const value = useMemo(
    () => ({
      state,
      stats,
      ready,
      toggleProblem,
      resetProgress,
      isPhaseUnlocked: (phaseId) => isPhaseUnlocked(phaseId, state.completed),
      unlockedAchievements: unlockedRef.current,
      days: daysRef.current,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, stats, ready],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
