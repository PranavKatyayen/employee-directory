import EmployeeCard from './EmployeeCard';

// Renders a list of employees with map(). Each card uses the employee's
// stable, unique id as its key so React can track items between renders.
// If the list is empty, a helpful message is shown instead (conditional rendering).

function EmployeeList({ employees, selectedDepartment }) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">No employees found</p>
        <p>
          There are no employees in{' '}
          <strong>{selectedDepartment}</strong> yet. Add one using the form, or
          choose another department.
        </p>
      </div>
    );
  }

  return (
    <div className="employee-grid">
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </div>
  );
}

export default EmployeeList;
