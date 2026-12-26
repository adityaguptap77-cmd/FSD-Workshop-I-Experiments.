import React, { useEffect, useState, useCallback } from 'react';
import { fetchStudents, createStudent, updateStudent, deleteStudent } from './api.js';

const EMPTY_FORM = { name: '', rollNo: '', age: '', branch: 'ELCE', email: '' };
const BRANCHES = ['ELCE', 'CSE', 'ECE', 'IT', 'ME'];

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchStudents({ search, branch: branchFilter });
      setStudents(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, branchFilter]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setNotice('');

    const payload = {
      name: form.name.trim(),
      rollNo: form.rollNo.trim(),
      age: Number(form.age),
      branch: form.branch,
      email: form.email.trim(),
    };

    try {
      if (editingId) {
        await updateStudent(editingId, payload);
        setNotice(`Updated ${payload.name}`);
      } else {
        await createStudent(payload);
        setNotice(`Added ${payload.name}`);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await loadStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (student) => {
    setEditingId(student._id);
    setForm({
      name: student.name || '',
      rollNo: student.rollNo || '',
      age: String(student.age || ''),
      branch: student.branch || 'ELCE',
      email: student.email || '',
    });
    setNotice('');
    setError('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = async (student) => {
    setError('');
    setNotice('');
    try {
      await deleteStudent(student._id);
      if (editingId === student._id) cancelEdit();
      setNotice(`Deleted ${student.name}`);
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  const avgAge = students.length
    ? (students.reduce((sum, s) => sum + Number(s.age || 0), 0) / students.length).toFixed(1)
    : '0.0';
  const branchCount = new Set(students.map((s) => s.branch)).size;

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <span className="eyebrow">FSD Workshop-I · Experiment 12</span>
          <h1>Student Management System</h1>
        </div>
        <div className="stack-badges">
          <span>React</span>
          <span>Express</span>
          <span>MongoDB</span>
          <span>Docker</span>
        </div>
      </header>

      <section className="stats">
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{students.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Branches</div>
          <div className="stat-value">{branchCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average Age</div>
          <div className="stat-value">{avgAge}</div>
        </div>
      </section>

      <main className="layout">
        <section className="panel form-panel">
          <h2>{editingId ? 'Edit Student' : 'Add New Student'}</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Full Name
              <input
                required
                placeholder="e.g. Aarav Sharma"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <div className="row-2">
              <label>
                Roll No.
                <input
                  required
                  placeholder="e.g. ELCE-01"
                  value={form.rollNo}
                  onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                />
              </label>
              <label>
                Age
                <input
                  required
                  type="number"
                  min="15"
                  max="100"
                  placeholder="20"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
              </label>
            </div>
            <label>
              Branch
              <select
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
              >
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>
            <label>
              Email (optional)
              <input
                type="email"
                placeholder="student@abes.ac.in"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Saving...' : editingId ? 'Update Student' : 'Add Student'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-ghost" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>

          {notice && <div className="alert alert-ok">{notice}</div>}
          {error && <div className="alert alert-err">{error}</div>}
        </section>

        <section className="panel table-panel">
          <div className="table-header">
            <h2>Student Directory</h2>
            <div className="filters">
              <input
                placeholder="Search name, roll no, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
                <option value="ALL">All Branches</option>
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="empty">Loading students...</div>
          ) : students.length === 0 ? (
            <div className="empty">No student records found. Add one using the form.</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Roll No.</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Branch</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student._id}>
                      <td className="mono">{student.rollNo}</td>
                      <td className="bold">{student.name}</td>
                      <td>{student.age}</td>
                      <td><span className="chip">{student.branch}</span></td>
                      <td className="muted">{student.email || '—'}</td>
                      <td className="actions">
                        <button className="btn-link" onClick={() => startEdit(student)}>Edit</button>
                        <button className="btn-link danger" onClick={() => handleDelete(student)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        ABES Engineering College, Ghaziabad · B.Tech 2nd Year – ELCE · Course 25VA351
      </footer>
    </div>
  );
}
