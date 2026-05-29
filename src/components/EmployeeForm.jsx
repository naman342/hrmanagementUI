import { useState } from 'react';

const initial = {
  fullName: '',
  jobTitle: '',
  country: '',
  salary: '',
};

export default function EmployeeForm({ jobTitles, countries, onSubmit, submitting, onCancel }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  function validate() {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required';
    if (!form.jobTitle) next.jobTitle = 'Job title is required';
    if (!form.country) next.country = 'Country is required';
    const salary = Number(form.salary);
    if (!form.salary && form.salary !== 0) next.salary = 'Salary is required';
    else if (Number.isNaN(salary) || salary <= 0) next.salary = 'Salary must be positive';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      fullName: form.fullName.trim(),
      jobTitle: Number(form.jobTitle),
      country: Number(form.country),
      salary: Number(form.salary),
    });
  }

  function handleReset() {
    setForm(initial);
    setErrors({});
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="e.g. Jane Doe"
        />
        {errors.fullName && <span className="field-error">{errors.fullName}</span>}
      </div>

      <div className="field">
        <label htmlFor="jobTitle">Job title</label>
        <select id="jobTitle" name="jobTitle" value={form.jobTitle} onChange={handleChange}>
          <option value="">Select job title</option>
          {jobTitles.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title}
            </option>
          ))}
        </select>
        {errors.jobTitle && <span className="field-error">{errors.jobTitle}</span>}
      </div>

      <div className="field">
        <label htmlFor="country">Country</label>
        <select id="country" name="country" value={form.country} onChange={handleChange}>
          <option value="">Select country</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.country && <span className="field-error">{errors.country}</span>}
      </div>

      <div className="field">
        <label htmlFor="salary">Salary</label>
        <input
          id="salary"
          name="salary"
          type="number"
          min="1"
          step="1"
          value={form.salary}
          onChange={handleChange}
          placeholder="e.g. 75000"
        />
        {errors.salary && <span className="field-error">{errors.salary}</span>}
      </div>

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={() => { handleReset(); onCancel?.(); }} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Creating…' : 'Continue'}
        </button>
      </div>
    </form>
  );
}
