import { useEffect, useState } from "react";

export default function Project() {
  const token = localStorage.getItem("token") || "";
  const userGroup = (localStorage.getItem("user_group") || "").toLowerCase();

  const [projects, setProjects] = useState([]);
  const [companies, setCompanies] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [searchName, setSearchName] = useState("");

  const [createName, setCreateName] = useState("");
  const [createCompanyId, setCreateCompanyId] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editCompanyId, setEditCompanyId] = useState("");

  const [viewProject, setViewProject] = useState(null);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteProjectId, setDeleteProjectId] = useState(null);

  const [showRestoreConfirm, setShowRestoreConfirm] = useState(false);
  const [restoreProjectId, setRestoreProjectId] = useState(null);

  const headersAuth = () => ({ Authorization: `Bearer ${token}` });

  useEffect(() => {
    loadCompanies();
    loadProjects();
  }, []);

  useEffect(() => {
    loadProjects();
  }, [searchName]);

  async function loadProjects() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://127.0.0.1:8000/projects/", {
        headers: headersAuth(),
      });

      if (!res.ok) throw new Error(`Failed to load projects (${res.status})`);

      let data = await res.json();

      if (searchName.trim()) {
        const q = searchName.trim().toLowerCase();
        data = data.filter((p) => (p.name || "").toLowerCase().includes(q));
      }

      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(String(err.message || err));
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  async function loadCompanies() {
    try {
      const res = await fetch("http://127.0.0.1:8000/companies/", {
        headers: headersAuth(),
      });

      if (!res.ok) return;

      const data = await res.json();
      setCompanies(Array.isArray(data) ? data : []);
    } catch {}
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!createName.trim()) {
      setError("Project name is required.");
      return;
    }

    if (userGroup === "admin" && !createCompanyId) {
      setError("Admin must select a company.");
      return;
    }

    const payload = {
      name: createName.trim(),
      company_id: createCompanyId || undefined,
    };

    try {
      setLoading(true);

      const res = await fetch("http://127.0.0.1:8000/projects/", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headersAuth() },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Create failed (${res.status})`);

      const created = await res.json();

      setMessage(`Project "${created.name}" created.`);
      setCreateName("");
      setCreateCompanyId("");

      loadProjects();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function beginEdit(project) {
    setEditId(project.id);
    setEditName(project.name);
    setEditCompanyId(project.company_id || "");
    setError("");
    setMessage("");
  }

  async function saveEdit() {
    if (!editName.trim()) {
      setError("Project name is required.");
      return;
    }

    if (userGroup === "admin" && !editCompanyId) {
      setError("Admin must select a company.");
      return;
    }

    const payload = {
      name: editName.trim(),
      company_id: editCompanyId || undefined,
    };

    try {
      setLoading(true);

      const res = await fetch(`http://127.0.0.1:8000/projects/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...headersAuth() },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Update failed (${res.status})`);

      const updated = await res.json();

      setMessage(`Project "${updated.name}" updated.`);
      setEditId(null);
      setEditName("");
      setEditCompanyId("");

      loadProjects();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function askDelete(id) {
    setDeleteProjectId(id);
    setShowDeleteConfirm(true);
  }

  async function confirmDelete() {
    try {
      setLoading(true);

      const res = await fetch(
        `http://127.0.0.1:8000/projects/${deleteProjectId}`,
        {
          method: "DELETE",
          headers: headersAuth(),
        }
      );

      if (!res.ok) throw new Error(`Delete failed (${res.status})`);

      setMessage("Project deleted.");
      setShowDeleteConfirm(false);
      setDeleteProjectId(null);

      loadProjects();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function cancelDelete() {
    setShowDeleteConfirm(false);
    setDeleteProjectId(null);
  }

  function askRestore(id) {
    setRestoreProjectId(id);
    setShowRestoreConfirm(true);
  }

  async function confirmRestore() {
    try {
      setLoading(true);

      const res = await fetch(
        `http://127.0.0.1:8000/projects/${restoreProjectId}/restore`,
        {
          method: "PUT",
          headers: headersAuth(),
        }
      );

      if (!res.ok) throw new Error(`Restore failed (${res.status})`);

      const restored = await res.json();

      setMessage(`Project "${restored.name}" restored.`);
      setShowRestoreConfirm(false);
      setRestoreProjectId(null);

      loadProjects();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function cancelRestore() {
    setShowRestoreConfirm(false);
    setRestoreProjectId(null);
  }

  async function viewDetails(id) {
    try {
      setLoading(true);

      const res = await fetch(`http://127.0.0.1:8000/projects/${id}`, {
        headers: headersAuth(),
      });

      if (!res.ok) throw new Error(`Failed to fetch project (${res.status})`);

      const data = await res.json();
      setViewProject(data);
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function companyNameById(id) {
    const c = companies.find((x) => Number(x.id) === Number(id));
    return c ? c.name : id;
  }

  return (
    <div>
      <h2>Projects</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading...</p>}

      {/* Search */}
      <section>
        <h3>Search</h3>
        <label>
          Project name:
          <input
            placeholder="Enter project name"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </label>

        <button onClick={loadProjects}>Search</button>
        <button
          onClick={() => {
            setSearchName("");
            loadProjects();
          }}
        >
          Clear
        </button>
      </section>

      <hr />

      {/* Create */}
      <section>
        <h3>Create Project</h3>

        <form onSubmit={handleCreate}>
          <label>
            Name:
            <input
              placeholder="Project name"
              required
              value={createName}
              onChange={(e) => setCreateName(e.target.value)}
            />
          </label>

          {userGroup === "admin" && (
            <label>
              Company:
              <select
                value={createCompanyId}
                onChange={(e) => setCreateCompanyId(e.target.value)}
              >
                <option value="">-- Select company --</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          <button type="submit">Create</button>
        </form>
      </section>

      <hr />

      {/* TABLE */}
      <section>
        <h3>Project List</h3>

        <table cellPadding="8">
          <thead>
            <tr>
              <th>S.No</th>
              <th>ID</th>
              <th>Name</th>
              <th>Company</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan="5">No projects found.</td>
              </tr>
            ) : (
              projects.map((p, idx) => (
                <tr key={p.id}>
                  <td>{idx + 1}</td>
                  <td>{p.id}</td>

                  {/* NAME */}
                  <td>
                    {editId === p.id ? (
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                      />
                    ) : (
                      p.name
                    )}
                  </td>

                  {/* COMPANY */}
                  <td>
                    {editId === p.id ? (
                      userGroup === "admin" ? (
                        <select
                          value={editCompanyId}
                          onChange={(e) => setEditCompanyId(e.target.value)}
                        >
                          <option value="">-- Select Company --</option>
                          {companies.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        companyNameById(p.company_id)
                      )
                    ) : (
                      companyNameById(p.company_id)
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td>
                    {editId === p.id ? (
                      <>
                        <button onClick={saveEdit}>Save</button>
                        <button
                          onClick={() => {
                            setEditId(null);
                            setEditName("");
                            setEditCompanyId("");
                          }}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => beginEdit(p)}>Edit</button>

                        {p.is_active ? (
                          <button onClick={() => askDelete(p.id)}>Delete</button>
                        ) : (
                          <button onClick={() => askRestore(p.id)}>
                            Restore
                          </button>
                        )}

                        <button onClick={() => viewDetails(p.id)}>View</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      {/* DELETE CONFIRM */}
      {showDeleteConfirm && (
        <div>
          <h4>Confirm delete</h4>
          <p>Are you sure you want to delete this project?</p>
          <button onClick={confirmDelete}>Yes</button>
          <button onClick={cancelDelete}>No</button>
        </div>
      )}

      {/* RESTORE CONFIRM */}
      {showRestoreConfirm && (
        <div>
          <h4>Confirm restore</h4>
          <p>Are you sure you want to restore this project?</p>
          <button onClick={confirmRestore}>Yes</button>
          <button onClick={cancelRestore}>No</button>
        </div>
      )}

      {/* VIEW PROJECT */}
      {viewProject && (
        <section>
          <h3>Project Details</h3>
          <p>
            <strong>ID:</strong> {viewProject.id}
          </p>
          <p>
            <strong>Name:</strong> {viewProject.name}
          </p>
          <p>
            <strong>Company:</strong>{" "}
            {companyNameById(viewProject.company_id)}
          </p>

          <button onClick={() => setViewProject(null)}>Close</button>
        </section>
      )}
    </div>
  );
}
