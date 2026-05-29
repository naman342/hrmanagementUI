export default function EmployeeCodeSelect({ employees, selectedCode, onChange, loading }) {
  return (
    <div className="field employee-code-select">
      <label htmlFor="employeeCode">Employee code</label>
      <select
        id="employeeCode"
        value={selectedCode}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading || employees.length === 0}
      >
        <option value="">
          {employees.length === 0 ? 'No employees on this page' : 'Select employee code'}
        </option>
        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>
            Employee code: {emp.id} — {emp.fullName}
          </option>
        ))}
      </select>
    </div>
  );
}
