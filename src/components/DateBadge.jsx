export default function DateBadge({ dia, mes }) {
  return (
    <div className="date-badge" aria-hidden="true">
      <span className="date-badge-day">{dia}</span>
      <span className="date-badge-month">{mes}</span>
    </div>
  );
}
