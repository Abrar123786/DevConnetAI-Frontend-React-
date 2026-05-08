import Icon from "../ui/Icon";
import profileImage from "./profile.png";

export default function ProfileHeader({ profile, editing, setEditing, setProfile }) {
  return (
    <div className="glass" style={{ borderRadius: 24, padding: 36, marginBottom: 20 }}>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>

        {/* Avatar */}
        <div style={{ position: "relative" }}>
          <img
            src={profileImage}
            alt="me"
            style={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              background: "#1a1a2e",
              border: "3px solid var(--border-bright)",
              objectFit: "cover"
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#7c3aed,#2563eb)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            }}
          >
            <Icon name="edit" size={12} />
          </div>
        </div>

        {/* Info / Edit form */}
        <div style={{ flex: 1 }}>
          {editing ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                className="input"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="Name"
              />

              <input
                className="input"
                value={profile.role}
                onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                placeholder="Role"
              />

              <input
                className="input"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                placeholder="Company"
              />

              <input
                className="input"
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                placeholder="Bio"
              />
            </div>
          ) : (
            <>
              <h2
                className="font-display"
                style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}
              >
                {profile.name}
              </h2>

              <p style={{ color: "var(--text-muted)", marginBottom: 4 }}>
                {profile.role} · {profile.company}
              </p>

              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: 14,
                  lineHeight: 1.7
                }}
              >
                {profile.bio}
              </p>
            </>
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <a
              href="#"
              className="btn-ghost"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                textDecoration: "none",
                padding: "7px 14px",
                fontSize: 13
              }}
            >
              <Icon name="github" size={14} /> GitHub
            </a>

            <a
              href="#"
              className="btn-ghost"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                textDecoration: "none",
                padding: "7px 14px",
                fontSize: 13,
                color: "#60a5fa"
              }}
            >
              <Icon name="linkedin" size={14} /> LinkedIn
            </a>

            <button
              className="btn-primary"
              onClick={() => setEditing(!editing)}
              style={{
                marginLeft: "auto",
                padding: "7px 16px",
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                gap: 4
              }}
            >
              {editing ? (
                <>
                  <Icon name="check" size={12} /> Save
                </>
              ) : (
                <>
                  <Icon name="edit" size={12} /> Edit
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}