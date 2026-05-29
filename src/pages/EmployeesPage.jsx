import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import ConfirmDialog from '../components/ConfirmDialog';
import EmployeeCodeSelect from '../components/EmployeeCodeSelect';
import EditSalaryForm from '../components/EditSalaryForm';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeTable from '../components/EmployeeTable';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import { useMetadata } from '../hooks/useMetadata';

export default function EmployeesPage() {
  const { jobTitles, countries, jobTitleMap, countryMap, loading: metaLoading, error: metaError, reload: reloadMeta } = useMetadata();
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [hasNext, setHasNext] = useState(false);
  const [selectedCode, setSelectedCode] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editSalaryEmployee, setEditSalaryEmployee] = useState(null);
  const [pendingCreate, setPendingCreate] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [pendingSalaryUpdate, setPendingSalaryUpdate] = useState(null);

  const loadEmployees = useCallback(async (pageNum, pageLimit) => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getEmployees(pageNum, pageLimit);
      setEmployees(data);
      setHasNext(data.length === pageLimit);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees(page, limit);
  }, [page, limit, loadEmployees]);

  useEffect(() => {
    setSelectedCode('');
    setSelectedEmployee(null);
  }, [page, limit]);

  async function handleCodeSelect(code) {
    setSelectedCode(code);
    if (!code) {
      setSelectedEmployee(null);
      return;
    }
    setDetailLoading(true);
    try {
      const employee = await api.getEmployee(code);
      setSelectedEmployee(employee);
    } catch (err) {
      setError(err.message);
      setSelectedEmployee(null);
    } finally {
      setDetailLoading(false);
    }
  }

  function handleFormSubmit(body) {
    setShowCreateModal(false);
    setPendingCreate(body);
  }

  async function confirmCreate() {
    if (!pendingCreate) return;
    setSubmitting(true);
    setMessage('');
    setError('');
    try {
      await api.createEmployee(pendingCreate);
      setMessage('Employee created successfully.');
      setPendingCreate(null);
      setPage(1);
      await loadEmployees(1, limit);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    setSubmitting(true);
    setError('');
    try {
      await api.deleteEmployee(pendingDelete.id);
      setMessage('Employee deactivated.');
      if (selectedCode === String(pendingDelete.id)) {
        setSelectedCode('');
        setSelectedEmployee(null);
      }
      setPendingDelete(null);
      await loadEmployees(page, limit);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function requestEditSalary(employee) {
    setEditSalaryEmployee(employee);
  }

  function handleSalaryFormSubmit(newSalary) {
    if (!editSalaryEmployee) return;
    const employee = editSalaryEmployee;
    setEditSalaryEmployee(null);
    setPendingSalaryUpdate({ employee, newSalary });
  }

  async function confirmSalaryUpdate() {
    if (!pendingSalaryUpdate) return;
    const { employee, newSalary } = pendingSalaryUpdate;
    setSubmitting(true);
    setError('');
    try {
      await api.updateSalary(employee.id, newSalary);
      setMessage(`Salary updated for ${employee.fullName}.`);
      setPendingSalaryUpdate(null);
      await loadEmployees(page, limit);
      if (selectedCode === String(employee.id)) {
        await handleCodeSelect(String(employee.id));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function requestDelete(employee) {
    setPendingDelete(employee);
  }

  if (metaLoading) return <p className="muted">Loading metadata…</p>;

  if (metaError) {
    return (
      <div className="alert alert-error">
        {metaError}
        <button type="button" className="btn btn-sm btn-ghost" onClick={reloadMeta}>
          Retry
        </button>
      </div>
    );
  }

  if (jobTitles.length === 0 || countries.length === 0) {
    return (
      <div className="alert alert-error">
        No job titles or countries found. Add them via the API metadata endpoints first.
      </div>
    );
  }

  const createSummary = pendingCreate
    ? `${pendingCreate.fullName} (salary: ${Number(pendingCreate.salary).toLocaleString()})`
    : '';

  return (
    <div className="page">
      <div className="page-header">
        <h2>Employees</h2>
        <p className="muted">View and manage employees</p>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <section className="card list-card">
        <div className="list-header">
          <h2>All employees</h2>
          <div className="list-header-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowCreateModal(true)}>
              + Create employee
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => loadEmployees(page, limit)}>
              Refresh
            </button>
          </div>
        </div>

        <EmployeeCodeSelect
          employees={employees}
          selectedCode={selectedCode}
          onChange={handleCodeSelect}
          loading={loading}
        />

        {selectedEmployee && (
          <div className="employee-detail card-inline">
            {detailLoading ? (
              <p className="muted">Loading details…</p>
            ) : (
              <>
                <strong>Employee code: {selectedEmployee.id}</strong>
                <span>{selectedEmployee.fullName}</span>
                <span>Job: {jobTitleMap[selectedEmployee.jobTitle] ?? selectedEmployee.jobTitle}</span>
                <span>Country: {countryMap[selectedEmployee.country] ?? selectedEmployee.country}</span>
                <span>Salary: {Number(selectedEmployee.salary).toLocaleString()}</span>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => requestEditSalary(selectedEmployee)}
                >
                  Edit salary
                </button>
              </>
            )}
          </div>
        )}

        {loading ? (
          <p className="muted">Loading employees…</p>
        ) : (
          <>
            <EmployeeTable
              employees={employees}
              jobTitleMap={jobTitleMap}
              countryMap={countryMap}
              selectedCode={selectedCode}
              onEditSalaryRequest={requestEditSalary}
              onDeleteRequest={requestDelete}
            />
            <Pagination
              page={page}
              limit={limit}
              hasNext={hasNext}
              onPageChange={setPage}
              onLimitChange={(nextLimit) => {
                setLimit(nextLimit);
                setPage(1);
              }}
            />
          </>
        )}
      </section>

      <Modal open={showCreateModal} title="Create employee" onClose={() => setShowCreateModal(false)}>
        {showCreateModal && (
          <EmployeeForm
            jobTitles={jobTitles}
            countries={countries}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowCreateModal(false)}
            submitting={false}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!pendingCreate}
        title="Confirm create employee"
        message={`Are you sure you want to create employee ${createSummary}?`}
        confirmLabel="Create employee"
        onConfirm={confirmCreate}
        onCancel={() => setPendingCreate(null)}
        loading={submitting}
      />

      <Modal
        open={!!editSalaryEmployee}
        title="Edit salary"
        onClose={() => setEditSalaryEmployee(null)}
      >
        {editSalaryEmployee && (
          <EditSalaryForm
            employee={editSalaryEmployee}
            onSubmit={handleSalaryFormSubmit}
            onCancel={() => setEditSalaryEmployee(null)}
            submitting={submitting}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!pendingSalaryUpdate}
        title="Confirm salary update"
        message={
          pendingSalaryUpdate
            ? `Update salary for employee code ${pendingSalaryUpdate.employee.id} (${pendingSalaryUpdate.employee.fullName}) from ${Number(pendingSalaryUpdate.employee.salary).toLocaleString()} to ${Number(pendingSalaryUpdate.newSalary).toLocaleString()}?`
            : ''
        }
        confirmLabel="Update salary"
        onConfirm={confirmSalaryUpdate}
        onCancel={() => setPendingSalaryUpdate(null)}
        loading={submitting}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title="Confirm delete employee"
        message={
          pendingDelete
            ? `Are you sure you want to deactivate employee code ${pendingDelete.id} (${pendingDelete.fullName})?`
            : ''
        }
        confirmLabel="Delete employee"
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
        loading={submitting}
        danger
      />
    </div>
  );
}
