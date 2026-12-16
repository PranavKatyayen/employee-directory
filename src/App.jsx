import { useState } from 'react';
import AddEmployee from './components/AddEmployee';
import DepartmentFilter from './components/DepartmentFilter';
import EmployeeList from './components/EmployeeList';
import ThemeToggle from './components/ThemeToggle';
import { DEPARTMENTS, FILTER_OPTIONS, initialEmployees } from './data/employees';

// Builds the next unique id (EMP-107, EMP-108, ...) from the existing ids.
function createEmployeeId(employees) {
  const highest = employees.reduce((max, emp) => {
    const number = Number(emp.id.replace('EMP-', ''));
    return number > max ? number : max;
  }, 100);
  return `EMP-${highest + 1}`;
}

// Start in the user's operating-system preference (light or dark).
function getInitialTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

// App is the single owner of shared state. Child components get data through
// props and report changes back through callback props (one-way data flow).
function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  // Passing a function to useState runs it only on the first render.
  const [theme, setTheme] = useState(getInitialTheme);

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function handleAddEmployee(newEmployee) {
    // Immutable update: build a new array instead of pushing into the old one,
    // so React sees a new reference and re-renders. Existing employees are kept.
    setEmployees((prev) => [
      ...prev,
      { ...newEmployee, id: createEmployeeId(prev) },
    ]);
  }

  // Derived data: computed on every render instead of being stored in state,
  // so it can never fall out of sync with `employees` or the selected filter.
  const visibleEmployees =
    selectedDepartment === 'All'
      ? employees
      : employees.filter((emp) => emp.department === selectedDepartment);

  return (
    // The data-theme attribute switches the CSS colour variables.
    <div className="app" data-theme={theme}>
      <div className="app__inner">
        <header className="app-header">
          <div>
            <h1>Employee Directory</h1>
            <p className="app-header__subtitle">
              View, add and filter employees by department.
            </p>
          </div>
          <div className="app-header__actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <div className="stats">
              <span className="stats__number">{employees.length}</span>
              <span className="stats__label">Total employees</span>
            </div>
          </div>
        </header>

        <main className="layout">
          <aside className="layout__sidebar">
            <AddEmployee departments={DEPARTMENTS} onAdd={handleAddEmployee} />
          </aside>

          <section className="layout__content">
            <div className="toolbar">
              <DepartmentFilter
                options={FILTER_OPTIONS}
                selected={selectedDepartment}
                onChange={setSelectedDepartment}
              />
              <p className="toolbar__count">
                Showing <strong>{visibleEmployees.length}</strong> of{' '}
                {employees.length}
              </p>
            </div>

            <EmployeeList
              employees={visibleEmployees}
              selectedDepartment={selectedDepartment}
            />
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
