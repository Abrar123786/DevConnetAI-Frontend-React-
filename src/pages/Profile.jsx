import { useState } from "react";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileStats  from "../components/profile/ProfileStats";

const DEFAULT_PROFILE = {
  name:       "Mohammed Abrar",
  role:       "Full Stack Engineer",
  company:    "Independent",
  bio:        "Builder, open-source contributor, and hackathon addict. Currently working on AI-powered dev tooling.",
  skills:     ["React", "Node.js", "Python", "LLMs", "PostgreSQL"],
  interests:  ["AI/ML", "Dev Tools", "Web Perf" , "DSA"],
  experience: "Student",
};

export default function Profile() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "88px 24px 48px" }}>
      <ProfileHeader
        profile={profile}
        editing={editing}
        setEditing={setEditing}
        setProfile={setProfile}
      />
      <ProfileStats profile={profile} />
    </div>
  );
}
