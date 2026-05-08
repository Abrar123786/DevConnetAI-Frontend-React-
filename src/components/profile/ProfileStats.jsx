import Tag from "../ui/Tag";

export default function ProfileStats({ profile }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div className="glass" style={{ borderRadius: 20, padding: 24 }}>
        <h3 className="font-display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Skills</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {profile.skills.map((s) => <Tag key={s}>{s}</Tag>)}
        </div>
      </div>

      <div className="glass" style={{ borderRadius: 20, padding: 24 }}>
        <h3 className="font-display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Interests</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {profile.interests.map((s) => <Tag key={s} variant="blue">{s}</Tag>)}
        </div>
      </div>

      <div className="glass" style={{ borderRadius: 20, padding: 24, gridColumn: "span 2" }}>
        <h3 className="font-display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Experience Level</h3>
        <Tag variant="green">{profile.experience}</Tag>
      </div>
    </div>
  );
}
