# Employee Directory Management

A simple employee directory built with **React + Vite** for the React Practical Assessment (Basic level).
Users can view employees as cards, add new employees through a validated form, and filter the directory by department.

The app uses only React's built-in features (functional components and `useState`). It has no Redux, no other state-management library, and no backend. All data comes from a local JavaScript array.

---

## Setup instructions

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or newer (includes npm).

```bash
# 1. Clone the repository
git clone https://github.com/PranavKatyayen/employee-directory.git
cd employee-directory

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Other scripts:

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload    |
| `npm run build`   | Create a production build in `dist/`    |
| `npm run preview` | Preview the production build locally    |
| `npm run lint`    | Lint the source code                    |

---

## Features

- **Employee cards:** each card shows ID, name, designation, department and email. A profile image is optional; when none is given, the card shows the employee's initials.
- **Add employee form:** a controlled form with validation for the required fields (name, designation, department, email, plus the email format). A new employee appears in the directory immediately, with no page refresh.
- **Department filter:** All, Development, Testing, HR and Management.
- **Employee count:** the total number of employees, plus "Showing X of Y" for the current filter.
- **Empty state:** a helpful message when no employees match the selected department. Management starts empty so you can see this; add a Management employee to watch it fill.
- **Stable unique IDs:** IDs are generated as `EMP-101`, `EMP-102`, ... and used as React `key`s.
- **Dark mode:** follows the operating-system theme on load and can be switched with the toggle in the header.
- **Responsive layout:** a two-column layout on desktop that stacks into one column on tablets and phones.

---

## Screenshots

### Directory (light mode)
![Directory](docs/screenshots/01-directory.jpg)

### Form validation
![Validation errors](docs/screenshots/02-validation.jpg)

### Empty filter result
![No employees in Management](docs/screenshots/03-empty-filter.jpg)

### Newly added employee appears immediately
![Employee added](docs/screenshots/04-employee-added.jpg)

### Dark mode
![Dark mode](docs/screenshots/05-dark-mode.jpg)

### Mobile view
<img src="docs/screenshots/06-mobile.jpg" alt="Mobile view" width="320" />

---

## Project structure

```
src/
├── App.jsx                     # Owns state; wires components together
├── main.jsx                    # Entry point: renders <App />
├── index.css                   # Styles, light/dark theme variables, responsive rules
├── data/
│   └── employees.js            # Local data source: departments + initial employees
└── components/
    ├── EmployeeCard.jsx        # Displays one employee (presentational)
    ├── EmployeeList.jsx        # Maps employees to cards, or shows the empty state
    ├── AddEmployee.jsx         # Controlled form with validation
    ├── DepartmentFilter.jsx    # Department filter buttons
    └── ThemeToggle.jsx         # Light/dark mode button
```

---

## Component design and data flow

```
App  (state: employees, selectedDepartment, theme)
 ├── ThemeToggle        ← theme, onToggle
 ├── AddEmployee        ← departments, onAdd
 ├── DepartmentFilter   ← options, selected, onChange
 └── EmployeeList       ← employees (already filtered), selectedDepartment
       └── EmployeeCard ← employee   (one per employee, key = employee.id)
```

- **One source of truth.** `App` owns the shared state. The child components need the same data, so the state lives in their closest common parent ("lifting state up").
- **One-way data flow.** Data goes down through **props**. Changes go back up through **callback props** (`onAdd`, `onChange`, `onToggle`). Children never change the parent's state directly.
- **Presentational vs. stateful components.** `EmployeeCard`, `EmployeeList`, `DepartmentFilter` and `ThemeToggle` only render what they receive, so they are easy to reuse. `AddEmployee` keeps local state for its own form fields and errors, because no other component needs that data.

## State management decisions

| State                 | Where it lives | Why                                                                 |
| --------------------- | -------------- | ------------------------------------------------------------------- |
| `employees`           | `App`          | Needed by the list, the count and the add form callback             |
| `selectedDepartment`  | `App`          | Needed by both the filter buttons and the list                      |
| `theme`               | `App`          | Applied to the whole page                                           |
| `formData`, `errors`  | `AddEmployee`  | Only the form uses them                                             |

- **The filtered list is derived, not stored.** `visibleEmployees` is calculated on every render from `employees` and `selectedDepartment`. Keeping it in separate state could let it get out of sync.
- **Immutable updates.** Adding an employee creates a new array (`[...prev, newEmployee]`) instead of calling `push`. Form updates copy the object (`{ ...prev, [name]: value }`). React compares references to decide what changed, so a new array or object tells it to re-render. Existing employees stay in the list because they are copied into the new array.
- **Functional updates.** `setEmployees(prev => ...)` and `setTheme(prev => ...)` always work from the latest state.

## How React updates the UI

1. The user submits the form. `handleSubmit` calls `event.preventDefault()`, so the browser does **not** reload the page.
2. If the data is valid, `AddEmployee` calls `onAdd(newEmployee)`, which runs `handleAddEmployee` in `App`.
3. `setEmployees` stores a new array, and React schedules a re-render of `App`.
4. `App` re-runs. It recalculates `visibleEmployees` and the count, and passes the new props down.
5. React compares the new output with the previous one. Because each card has a stable `key` (`employee.id`), React keeps the existing cards and only adds the new one to the DOM.

## React concepts demonstrated

- JSX and functional components
- Props for passing employee data and callbacks
- `useState` for employees, the selected department, the theme and form state
- Event handling for form input, form submission, filter clicks and the theme toggle
- Rendering lists with `map()` and unique, stable `key`s
- Conditional rendering (empty state, validation messages, success message, image or initials, theme label)
- Immutable state updates
