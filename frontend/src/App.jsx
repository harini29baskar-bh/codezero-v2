import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { FeedbackProvider } from "./context/FeedbackContext";
import { ProgressProvider, useProgress } from "./context/ProgressContext";
import Login from "./components/Login";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import IntroBanner from "./components/IntroBanner";
import ProblemTrail from "./components/ProblemTrail";
import Leaderboard from "./components/Leaderboard";
import Toasts from "./components/Toasts";
import StatsModal from "./components/StatsModal";

function MainApp() {
  const [lbOpen, setLbOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const { ready } = useProgress();

  if (!ready) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", color: "var(--text-faint)" }}>
        Loading your progress…
      </div>
    );
  }

  return (
    <>
      <Header onOpenStats={() => setStatsOpen(true)} />
      <div className="app-shell">
        <Sidebar />
        <main>
          <IntroBanner />
          <div id="page-content">
            <ProblemTrail />
          </div>
          <div className="footer-note">
            200 carefully ordered problems · Build consistency, master patterns, get
            placement ready.
          </div>
        </main>
      </div>

      <Leaderboard open={lbOpen} onClose={() => setLbOpen(false)} />
      <button
        className={"community-fab" + (lbOpen ? " hide" : "")}
        onClick={() => setLbOpen(true)}
        aria-label="Open leaderboard"
      >
        <span className="community-fab-icon">🏆</span>
        <span className="community-fab-text">Leaderboard</span>
      </button>

      <StatsModal open={statsOpen} onClose={() => setStatsOpen(false)} />
      <Toasts />
    </>
  );
}

function Gate() {
  const { user, booting } = useAuth();
  if (booting) return null;
  if (!user) return <Login />;
  return (
    <ProgressProvider>
      <MainApp />
    </ProgressProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <FeedbackProvider>
        <Gate />
      </FeedbackProvider>
    </AuthProvider>
  );
}
