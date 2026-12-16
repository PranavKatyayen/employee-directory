import { useState } from 'react';

// Controlled form for adding an employee. The form keeps its own field values
// and validation errors in local state; when the data is valid it hands a new
// employee object to the parent through the onAdd prop.

const EMPTY_FORM = {
  name: '',
  designation: '',
  department: '',
  email: '',
  image: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Name is required.';
  if (!values.designation.trim()) errors.designation = 'Designation is required.';
  if (!values.department) errors.department = 'Please choose a department.';

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}

function AddEmployee({ departments, onAdd }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    // Immutable update: copy the old object and replace one field.
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as soon as the user edits it.
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setSuccessMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage('');
      return;
    }

    onAdd({
      name: formData.name.trim(),
      designation: formData.designation.trim(),
      department: formData.department,
      email: formData.email.trim(),
      image: formData.image.trim(),
    });

    setSuccessMessage(`${formData.name.trim()} was added to the directory.`);
    setFormData(EMPTY_FORM);
    setErrors({});
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2>Add employee</h2>

      <div className="field">
        <label htmlFor="name">Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Ananya Gupta"
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <span className="field__error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="designation">Designation *</label>
        <input
          id="designation"
          name="designation"
          type="text"
          value={formData.designation}
          onChange={handleChange}
          placeholder="e.g. UI Developer"
          aria-invalid={Boolean(errors.designation)}
        />
        {errors.designation && (
          <span className="field__error">{errors.designation}</span>
        )}
      </div>

      <div className="field">
        <label htmlFor="department">Department *</label>
        <select
          id="department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          aria-invalid={Boolean(errors.department)}
        >
          <option value="">Select a department</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        {errors.department && (
          <span className="field__error">{errors.department}</span>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="name@company.com"
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="field__error">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="image">Profile image URL (optional)</label>
        <input
          id="image"
          name="image"
          type="url"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <button type="submit" className="btn-primary">
        Add employee
      </button>

      {successMessage && <p className="form-success">{successMessage}</p>}
    </form>
  );
}

export default AddEmployee;
