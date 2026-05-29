export default function EmployeeTable({
  employees,
  jobTitleMap,
  countryMap,
  selectedCode = '',
  onEditSalaryRequest,
  onDeleteRequest,
}) {
  if (employees.length === 0) {
    return <p className="muted">No active employees yet. Use Create employee to add one.</p>;
  }

  return (
    <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Employee code</th>
              <th>Name</th>
              <th>Job title</th>
              <th>Country</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className={selectedCode === String(emp.id) ? 'row-selected' : ''}>
                <td className="cell-code">{emp.id}</td>
                <td>{emp.fullName}</td>
                <td>{jobTitleMap[emp.jobTitle] ?? emp.jobTitle}</td>
                <td>{countryMap[emp.country] ?? emp.country}</td>
                <td>{Number(emp.salary).toLocaleString()}</td>
                <td className="actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => onEditSalaryRequest(emp)}
                  >
                    Edit salary
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => onDeleteRequest(emp)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  );
}
