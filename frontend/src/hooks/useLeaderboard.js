import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";

// Polls the backend leaderboard endpoint. Re-fetches whenever the number of
// problems you've solved changes (so your own row updates instantly) and on
// a timer so you see other people's progress too.
export function useLeaderboard() {
  const { user } = useAuth();
  const { stats } = useProgress();
  const [entries, setEntries] = useState([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchBoard() {
      try {
        const list = await api.getLeaderboard();
        if (cancelled) return;
        setEntries(list);
        setLive(true);
      } catch {
        if (cancelled) return;
        setLive(false);
      }
    }

    fetchBoard();
    const interval = setInterval(fetchBoard, 15000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, stats.solved]);

  return { entries, live };
}
