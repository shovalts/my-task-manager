export default function TaskFilters({ filter, onFilterChange, onClearCompleted, hasCompleted }) {
  const filters = ['All', 'Active', 'Completed'];

  return (
    <div className="task-filters">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onFilterChange(f)}
          className={`filter-btn ${filter === f ? 'active' : ''}`}
        >
          {f}
        </button>
      ))}

      {hasCompleted && (
        <button
          onClick={onClearCompleted}
          className={`filter-btn clear-btn`}
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}
