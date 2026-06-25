import { useState, useMemo } from "react";

const MembersList = ({ members, loading }) => {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortField, setSortField] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const filtered = useMemo(() => {
    let result = [...members];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q)
      );
    }

    if (filterType !== "All") result = result.filter(m => m.membershipType === filterType);
    if (filterStatus !== "All") result = result.filter(m => m.status === filterStatus);

    result.sort((a, b) => {
      const av = a[sortField]?.toLowerCase?.() ?? a[sortField];
      const bv = b[sortField]?.toLowerCase?.() ?? b[sortField];
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [members, search, filterType, filterStatus, sortField, sortDir]);

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="sort-icon">⇅</span>;
    return <span className="sort-icon">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  const TypeBadge = ({ type }) => (
    <span className={`type-badge ${type.toLowerCase()}`}>{type}</span>
  );

  const StatusBadge = ({ status }) => (
    <span className={`badge ${status.toLowerCase()}`}>
      <span className="badge-dot" />
      {status}
    </span>
  );

  return (
    <div className="card">
      <div className="table-toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-row">
          <select className="filter-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="All">All Types</option>
            <option value="Basic">Basic</option>
            <option value="Premium">Premium</option>
            <option value="VIP">VIP</option>
          </select>
          <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <span className="count-badge">{filtered.length} members</span>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th className={sortField === "name" ? "sorted" : ""} onClick={() => handleSort("name")}>
                Name <SortIcon field="name" />
              </th>
              <th className={sortField === "membershipType" ? "sorted" : ""} onClick={() => handleSort("membershipType")}>
                Plan <SortIcon field="membershipType" />
              </th>
              <th className={sortField === "status" ? "sorted" : ""} onClick={() => handleSort("status")}>
                Status <SortIcon field="status" />
              </th>
              <th className={sortField === "joinDate" ? "sorted" : ""} onClick={() => handleSort("joinDate")}>
                Joined <SortIcon field="joinDate" />
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="loading-row">
                  <td><div className="skeleton" style={{ width: "60%" }} /></td>
                  <td><div className="skeleton" style={{ width: "40%" }} /></td>
                  <td><div className="skeleton" style={{ width: "50%" }} /></td>
                  <td><div className="skeleton" style={{ width: "45%" }} /></td>
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="4">
                  <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <div className="empty-title">No members found</div>
                    <div className="empty-sub">Try adjusting your search or filters</div>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map(member => (
                <tr key={member.id}>
                  <td>
                    <div className="member-name">{member.name}</div>
                    <div className="member-email">{member.email}</div>
                  </td>
                  <td><TypeBadge type={member.membershipType} /></td>
                  <td><StatusBadge status={member.status} /></td>
                  <td><span className="member-date">{new Date(member.joinDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MembersList;
