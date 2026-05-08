import AttendeeCard from "./AttendeeCard";
import Skeleton     from "../ui/Skeleton";

export default function AttendeeGrid({ attendees, loading, onCardClick }) {
  if (loading) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
        {Array(6).fill(0).map((_, i) => (
          <div key={i} className="glass" style={{ borderRadius: 20, padding: 20 }}>
            <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
              <Skeleton w={52} h={52} r={26} />
              <div style={{ flex: 1 }}>
                <Skeleton h={16} />
                <div style={{ marginTop: 6 }} />
                <Skeleton w="60%" h={12} />
              </div>
            </div>
            <Skeleton h={12} />
            <div style={{ marginTop: 6 }} />
            <Skeleton h={12} w="80%" />
            <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
              <Skeleton w={60} h={24} />
              <Skeleton w={60} h={24} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (attendees.length === 0) {
    return (
      <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "48px 0" }}>
        No attendees match your filters.
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
      {attendees.map((p) => (
        <AttendeeCard key={p.id} person={p} onClick={onCardClick} />
      ))}
    </div>
  );
}
