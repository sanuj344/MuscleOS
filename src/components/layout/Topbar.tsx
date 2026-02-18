import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { classesSchedule, members, payments } from "../../data/mockData";
import Button from "../ui/Button";

const Topbar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const index = useMemo(
    () => [
      ...members.map((member) => ({
        title: member.name,
        subtitle: `Member • ${member.plan}`,
        path: "/members",
      })),
      ...payments.map((payment) => ({
        title: payment.member,
        subtitle: `Payment ${payment.id} • ${payment.status}`,
        path: "/payments",
      })),
      ...classesSchedule.map((session) => ({
        title: session.className,
        subtitle: `Class • ${session.trainer}`,
        path: "/classes",
      })),
    ],
    []
  );

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(lower) ||
        item.subtitle.toLowerCase().includes(lower)
    );
  }, [index, query]);

  const handleSearch = () => {
    if (!query.trim()) {
      setOpen(false);
      return;
    }
    setOpen(true);
  };

  const handleSelect = (path: string) => {
    navigate(path);
    setOpen(false);
    setQuery("");
  };

  return (
    <header className="topbar">
      <div className="topbar-search">
        <input
          className="input"
          placeholder="Search members, payments, classes"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            if (!event.target.value.trim()) setOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") handleSearch();
          }}
        />
        <Button variant="secondary" onClick={handleSearch}>
          Search
        </Button>
        {open && (
          <div className="search-results">
            {results.length === 0 ? (
              <div className="search-empty">No results found.</div>
            ) : (
              results.slice(0, 6).map((result) => (
                <button
                  key={`${result.title}-${result.subtitle}`}
                  className="search-item"
                  onClick={() => handleSelect(result.path)}
                >
                  <span className="search-item-title">{result.title}</span>
                  <span className="search-item-subtitle">{result.subtitle}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
      <div className="topbar-actions">
        <Button variant="ghost">Notifications</Button>
        <div className="topbar-profile">
          <div className="avatar">AD</div>
          <div>
            <p className="profile-name">Admin</p>
            <span className="profile-role">Owner</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
