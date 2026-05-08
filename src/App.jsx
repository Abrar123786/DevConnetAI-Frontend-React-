import { useState } from "react";
import "./index.css";

import Navbar       from "./components/layout/Navbar";
import FloatingAI   from "./components/layout/FloatingAI";
import PersonModal  from "./components/profile/PersonModal";

import Landing         from "./pages/Landing";
import Dashboard       from "./pages/Dashboard";
import Profile         from "./pages/Profile";
import Chat            from "./pages/Chat";
import AIPanel         from "./pages/AIPanel";
import Recommendations from "./pages/Recommendations";

export default function App() {
  const [page,           setPage]           = useState("landing");
  const [darkMode,       setDarkMode]       = useState(true);
  const [selectedPerson, setSelectedPerson] = useState(null);

  function renderPage() {
    switch (page) {
      case "landing":         return <Landing         setPage={setPage} />;
      case "dashboard":       return <Dashboard       setPage={setPage} setSelectedPerson={setSelectedPerson} />;
      case "profile":         return <Profile />;
      case "chat":            return <Chat />;
      case "ai-panel":        return <AIPanel />;
      case "recommendations": return <Recommendations setPage={setPage} setSelectedPerson={setSelectedPerson} />;
      case "person-modal":    return <Dashboard       setPage={setPage} setSelectedPerson={setSelectedPerson} />;
      default:                return <Landing         setPage={setPage} />;
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar
        page={page}
        setPage={setPage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {renderPage()}

      <FloatingAI setPage={setPage} />

      {selectedPerson && (
        <PersonModal
          person={selectedPerson}
          onClose={() => setSelectedPerson(null)}
        />
      )}
    </div>
  );
}
