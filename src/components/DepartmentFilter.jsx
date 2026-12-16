// Reusable filter bar. It does not own the selected value: the parent passes
// it in as a prop and gets told about changes through the onChange callback.

function DepartmentFilter({ options, selected, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Filter by department">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={option === selected ? 'filter__btn is-active' : 'filter__btn'}
          aria-pressed={option === selected}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default DepartmentFilter;
