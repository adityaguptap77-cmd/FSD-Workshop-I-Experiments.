const API_BASE = '/api/students';

async function parseJson(response) {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `Request failed with status ${response.status}`);
  }
  return payload;
}

export async function fetchStudents({ search = '', branch = 'ALL' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (branch && branch !== 'ALL') params.set('branch', branch);
  const query = params.toString();
  const res = await fetch(query ? `${API_BASE}?${query}` : API_BASE);
  return parseJson(res);
}

export async function createStudent(student) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });
  return parseJson(res);
}

export async function updateStudent(id, student) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });
  return parseJson(res);
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
  return parseJson(res);
}
