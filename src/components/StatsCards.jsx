const StatsCards = ({ stats }) => {
  return (
    <div className="stats-grid">
      <div className="stat-card purple">
        <div className="stat-icon">👥</div>
        <div className="stat-label">Active Members</div>
        <div className="stat-value">{stats.activeMembers.toLocaleString()}</div>
        <span className="stat-badge up">↑ 12% this month</span>
      </div>

      <div className="stat-card green">
        <div className="stat-icon">💰</div>
        <div className="stat-label">Monthly Revenue</div>
        <div className="stat-value">${stats.revenue.toLocaleString()}</div>
        <span className="stat-badge live">● Live</span>
      </div>

      <div className="stat-card blue">
        <div className="stat-icon">✨</div>
        <div className="stat-label">New Signups Today</div>
        <div className="stat-value">{stats.newSignupsToday}</div>
        <span className="stat-badge today">⚡ Today</span>
      </div>
    </div>
  );
};

export default StatsCards;
