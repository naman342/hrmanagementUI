const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.message || `Request failed (${response.status})`;
    throw new Error(message);
  }

  return data;
}

export const api = {
  getJobTitles: () => request('/metaData/getjobTitles'),
  getCountries: () => request('/metaData/getCountryNames'),
  getEmployees: (page = 1, limit = 10) =>
    request(`/employees/getAllEmployees?page=${page}&limit=${limit}`),
  getEmployee: (id) => request(`/employees/${id}`),
  createEmployee: (body) =>
    request('/employees', { method: 'POST', body: JSON.stringify(body) }),
  updateSalary: (id, salary) =>
    request(`/employees/${id}/salary`, {
      method: 'PATCH',
      body: JSON.stringify({ salary }),
    }),
  deleteEmployee: (id) =>
    request(`/employees/${id}`, { method: 'DELETE' }),
  getMaxSalary: (filters) => {
    const params = new URLSearchParams();
    if (filters.country) params.set('country', filters.country);
    if (filters.jobTitle) params.set('jobTitle', filters.jobTitle);
    return request(`/employees/maxSalary?${params}`);
  },
  getMinSalary: (filters) => {
    const params = new URLSearchParams();
    if (filters.country) params.set('country', filters.country);
    if (filters.jobTitle) params.set('jobTitle', filters.jobTitle);
    return request(`/employees/minSalary?${params}`);
  },
};
