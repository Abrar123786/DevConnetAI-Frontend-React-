import { useState, useEffect } from "react";
import EventBanner   from "../components/dashboard/EventBanner";
import SearchFilters from "../components/dashboard/SearchFilters";
import AttendeeGrid  from "../components/dashboard/AttendeeGrid";
import { ATTENDEES } from "../data/mockData";

export default function Dashboard({ setPage, setSelectedPerson }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const filtered = ATTENDEES.filter((p) => {
    const matchFilter =
      filter === "All" ||
      p.skills.some((s) => s.toLowerCase().includes(filter.toLowerCase())) ||
      p.role.toLowerCase().includes(filter.toLowerCase());
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  function handleCardClick(person) {
    setSelectedPerson(person);
    setPage("person-modal");
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 24px 48px" }}>
      <EventBanner />
      <SearchFilters
        search={search} setSearch={setSearch}
        filter={filter} setFilter={setFilter}
      />
      <AttendeeGrid
        attendees={filtered}
        loading={loading}
        onCardClick={handleCardClick}
      />
    </div>
  );
}
