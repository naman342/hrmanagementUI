import { useState } from 'react';

export default function EditSalaryForm({ employee, onSubmit, onCancel, submitting }) {
  const [salary, setSalary] = useState(String(employee.salary));
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const value = Number(salary);
    if (!salary || Number.isNaN(value) || value <= 0) {
      setError('Salary must be a positive number');
      return;
    }
    setError('');
    onSubmit(value);
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <p className="edit-salary-info">
        Employee code: <strong>{employee.id}</strong> — {employee.fullName}
      </p>
      <p className="muted edit-salary-current">
        Current salary: {Number(employee.salary).toLocaleString()}
      </p>

      <div className="field">
        <label htmlFor="newSalary">New salary</label>
        <input
          id="newSalary"
          name="newSalary"
          type="number"
          min="1"
          step="1"
          value={salary}
          onChange={(e) => {
            setSalary(e.target.value);
            setError('');
          }}
          placeholder="Enter new salary"
        />
        {error && <span className="field-error">{error}</span>}
      </div>

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          Continue
        </button>
      </div>
    </form>
  );
}
