import { useEffect, useMemo, useState } from "react";
import "./App.css";

const EMPTY_FORM = {
  name: "",
  rollNo: "",
  email: "",
  age: "",
  branch: "CSE",
  semester: "3"
};

const BRANCHES = ["CSE", "IT", "ECE", "EEE", "ME", "CE"];

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function loadStudents() {
    setLoading(true);
    try {
      const res = await fetch("/api/students");
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Failed to load students");
      setStudents(json.data || []);
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchesBranch = branchFilter === "ALL" || s.branch === branchFilter;
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !query ||
        s.name.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query) ||
        String(s.rollNo).includes(query);
      return matchesBranch && matchesSearch;
    });
  }, [students, searchTerm, branchFilter]);

  const stats = useMemo(() => {
    const total = students.length;
    const avgAge = total
      ? (students.reduce((sum, s) => sum + Number(s.age || 0), 0) / total).toFixed(1)
      : "0.0";
    const activeBranches = new Set(students.map((s) => s.branch)).size;
    return { total, avgAge, activeBranches };
  }, [students]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function startEdit(student) {
    setEditingId(student._id);
    setForm({
      name: student.name,
      rollNo: String(student.rollNo),
      email: student.email,
      age: String(student.age),
      branch: student.branch,
      semester: String(student.semester)
    });
    setStatus(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const payload = {
      name: form.name.trim(),
      rollNo: Number(form.rollNo),
      email: form.email.trim(),
      age: Number(form.age),
      branch: form.branch,
      semester: Number(form.semester)
    };

    try {
      const url = editingId ? `/api/students/${editingId}` : "/api/students";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Request failed");

      setStatus({
        type: "success",
        text: editingId ? "Student record updated." : "Student record added."
      });
      setEditingId(null);
      setForm(EMPTY_FORM);
      await loadStudents();
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id, name) {
    setStatus(null);
    try {
      const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Delete failed");
      if (editingId === id) cancelEdit();
      setStatus({ type: "success", text: `Deleted student ${name}.` });
      await loadStudents();
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    }
  }

  return (
    <div className="sms-shell">
      <header className="sms-header">
        <div className="sms-header-inner">
          <h1>Student Management System</h1>
          <p>React + Express + MongoDB &mdash; Dockerized &amp; Render-ready</p>
        </div>
      </header>

      <main className="sms-main">
        <ul className="stats-grid" aria-label="Student summary statistics">
          <li className="stat-card">
            <span className="stat-label">Total Students</span>
            <span className="stat-value">{stats.total}</span>
          </li>
          <li className="stat-card">
            <span className="stat-label">Average Age</span>
            <span className="stat-value">{stats.avgAge}</span>
          </li>
          <li className="stat-card">
            <span className="stat-label">Branches Active</span>
            <span className="stat-value">{stats.activeBranches}</span>
          </li>
        </ul>

        <div className="workspace-grid">
          <section className="panel" aria-labelledby="form-heading">
            <h2 id="form-heading">{editingId ? "Edit Student" : "Add Student"}</h2>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`status-banner ${status.type === "error" ? "status-error" : "status-success"}`}
              >
                {status.text}
              </div>
            )}

            <form onSubmit={handleSubmit} aria-labelledby="form-heading">
              <div className="field">
                <label htmlFor="sms-name">Full name</label>
                <input
                  id="sms-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="sms-rollno">Roll number</label>
                <input
                  id="sms-rollno"
                  name="rollNo"
                  type="text"
                  inputMode="numeric"
                  pattern="\d+"
                  value={form.rollNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="sms-email">Email</label>
                <input
                  id="sms-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="sms-age">Age (15-100)</label>
                <input
                  id="sms-age"
                  name="age"
                  type="text"
                  inputMode="numeric"
                  pattern="\d+"
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="sms-branch">Branch</label>
                <select id="sms-branch" name="branch" value={form.branch} onChange={handleChange}>
                  {BRANCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="sms-semester">Semester</label>
                <select id="sms-semester" name="semester" value={form.semester} onChange={handleChange}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={String(sem)}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? "Saving..." : editingId ? "Update Student" : "Save Student"}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="panel" aria-labelledby="directory-heading">
            <h2 id="directory-heading">Student Directory</h2>

            <search>
              <form
                className="toolbar"
                onSubmit={(e) => e.preventDefault()}
                aria-label="Filter student records"
              >
                <div className="field">
                  <label htmlFor="sms-search">Search name, email, or roll number</label>
                  <input
                    id="sms-search"
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Type to filter..."
                  />
                </div>
                <div className="field">
                  <label htmlFor="sms-branch-filter">Filter by branch</label>
                  <select
                    id="sms-branch-filter"
                    value={branchFilter}
                    onChange={(e) => setBranchFilter(e.target.value)}
                  >
                    <option value="ALL">All Branches</option>
                    {BRANCHES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </form>
            </search>

            {loading ? (
              <p>Loading student records...</p>
            ) : filteredStudents.length === 0 ? (
              <p>No student records match the current filter.</p>
            ) : (
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="sms-table-caption"
                className="table-wrapper"
              >
                <table>
                  <caption id="sms-table-caption">
                    Registered students ({filteredStudents.length})
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Roll No</th>
                      <th scope="col">Email</th>
                      <th scope="col">Age</th>
                      <th scope="col">Branch</th>
                      <th scope="col">Sem</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr key={student._id}>
                        <th scope="row">{student.name}</th>
                        <td data-label="Roll No">{student.rollNo}</td>
                        <td data-label="Email">{student.email}</td>
                        <td data-label="Age">{student.age}</td>
                        <td data-label="Branch">{student.branch}</td>
                        <td data-label="Sem">{student.semester}</td>
                        <td data-label="Actions">
                          <div className="row-actions">
                            <button
                              type="button"
                              className="btn btn-edit"
                              onClick={() => startEdit(student)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger"
                              onClick={() => handleDelete(student._id, student.name)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="sms-footer">
        FSD Workshop-I (25VA351) &mdash; Experiment 12
      </footer>
    </div>
  );
}
