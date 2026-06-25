import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import MembersList from "./components/MembersList";
import AddMemberForm from "./components/AddMemberForm";
import { initialMembers, stats } from "./data/members";
import "./index.css";

const App = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Simulate loading from API
    const timer = setTimeout(() => {
      setMembers(initialMembers);
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const handleAddMember = (newMember) => {
    setMembers(prev => [newMember, ...prev]);
    setToast(`${newMember.name} added successfully!`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="app">
      <Navbar />
      <div className="main-content">
        <div className="section-header" style={{ marginBottom: "1.5rem" }}>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.4px" }}>
            Dashboard
          </h1>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "3px" }}>
            Your membership overview at a glance
          </p>
        </div>

        <StatsCards stats={stats} />

        <div className="two-col">
          <div>
            <div className="section-header">
              <div className="section-title">All Members</div>
              <div className="section-sub">Search, filter, and sort your member list</div>
            </div>
            <MembersList members={members} loading={loading} />
          </div>

          <div>
            <div className="section-header">
              <div className="section-title">Add Member</div>
              <div className="section-sub">New member appears instantly in the list</div>
            </div>
            <AddMemberForm onAdd={handleAddMember} />
          </div>
        </div>
      </div>

      {toast && (
        <div className="toast">
          ✅ {toast}
        </div>
      )}
    </div>
  );
};

export default App;
