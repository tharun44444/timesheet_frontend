import { useEffect, useState } from "react";

export default function User() {
  const token = localStorage.getItem("token") || "";
  const storedGroup = (localStorage.getItem("user_group") || "").toLowerCase();
  const currentUserId = Number(localStorage.getItem("user_id") || 0);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [query, setQuery] = useState("");

  const [createUsername, setCreateUsername] = useState("");
  const [createFirstName, setCreateFirstName] = useState("");
  const [createLastName, setCreateLastName] = useState("");
  const [createEmail, setCreateEmail] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [createUserGroup, setCreateUserGroup] = useState("");

  const [editId, setEditId] = useState(null);
  const [editUsername, setEditUsername] = useState("");
  const [editFirstName, setEditFirstName] = useState("");
  const [editLastName, setEditLastName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editUserGroup, setEditUserGroup] = useState("");

  const [viewUser, setViewUser] = useState(null);

  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const USER_GROUPS = ["admin", "company", "staff"];

  const headersAuth = () => ({ Authorization: `Bearer ${token}` });

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      loadUsers();
      return;
    }
    const q = query.trim().toLowerCase();
    setUsers((prev) =>
      prev.filter(
        (u) =>
          (u.username || "").toLowerCase().includes(q) ||
          (u.email || "").toLowerCase().includes(q)
      )
    );
  }, [query]);

  async function loadUsers() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://127.0.0.1:8000/users/", {
        headers: headersAuth(),
      });
      if (!res.ok) throw new Error(`Failed to load users (${res.status})`);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(String(err.message || err));
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (storedGroup !== "admin") {
      setError("Only admin can create users.");
      return;
    }
    if (!createUsername.trim() || !createEmail.trim() || !createPassword) {
      setError("username, email and password are required.");
      return;
    }
    if (!createUserGroup) {
      setError("Admin must select a user group.");
      return;
    }

    const payload = {
      username: createUsername.trim(),
      first_name: createFirstName.trim() || undefined,
      last_name: createLastName.trim() || undefined,
      email: createEmail.trim(),
      password: createPassword,
      user_group_name: createUserGroup,
    };

    try {
      setLoading(true);
      const res = await fetch("http://127.0.0.1:8000/users/", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headersAuth() },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Create failed (${res.status})`);

      const created = await res.json();
      setMessage(`User "${created.username}" created.`);

      setCreateUsername("");
      setCreateFirstName("");
      setCreateLastName("");
      setCreateEmail("");
      setCreatePassword("");
      setCreateUserGroup("");

      await loadUsers();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function beginEdit(u) {
    setEditId(u.id);
    setEditUsername(u.username || "");
    setEditFirstName(u.first_name || "");
    setEditLastName(u.last_name || "");
    setEditEmail(u.email || "");
    setEditUserGroup(u.user_group_name || "");
  }

  async function saveEdit() {
    if (!editId) return;

    if (!editUsername.trim() || !editEmail.trim()) {
      setError("username and email are required.");
      return;
    }

    const payload = {
      username: editUsername.trim(),
      first_name: editFirstName.trim() || undefined,
      last_name: editLastName.trim() || undefined,
      email: editEmail.trim(),
    };

    if (storedGroup === "admin" && editUserGroup) {
      payload.user_group_name = editUserGroup;
    }

    try {
      setLoading(true);

      const res = await fetch(`http://127.0.0.1:8000/users/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...headersAuth() },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Update failed (${res.status})`);

      setMessage(`User updated.`);

      setEditId(null);
      setEditUsername("");
      setEditFirstName("");
      setEditLastName("");
      setEditEmail("");
      setEditUserGroup("");

      await loadUsers();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function askDelete(id) {
    setDeleteId(id);
    setShowDeleteConfirm(true);
  }

  async function confirmDelete() {
    try {
      setLoading(true);
      const res = await fetch(`http://127.0.0.1:8000/users/${deleteId}`, {
        method: "DELETE",
        headers: headersAuth(),
      });

      if (!res.ok) throw new Error(`Delete failed (${res.status})`);

      setMessage("User deleted.");
      setShowDeleteConfirm(false);
      setDeleteId(null);
      await loadUsers();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function cancelDelete() {
    setShowDeleteConfirm(false);
    setDeleteId(null);
  }

  async function viewUserDetails(id) {
    try {
      setLoading(true);
      const res = await fetch(`http://127.0.0.1:8000/users/${id}`, {
        headers: headersAuth(),
      });

      if (!res.ok) throw new Error(`Failed to fetch user (${res.status})`);

      const data = await res.json();
      setViewUser(data);
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function canEditRow(row) {
    if (storedGroup === "admin") return true;
    if (storedGroup === "company") return true;
    if (storedGroup === "staff") return row.id === currentUserId;
    return false;
  }

  function canDelete() {
    return storedGroup === "admin";
  }

  function canCreate() {
    return storedGroup === "admin";
  }

  return (
    <div>
      <h2>Users</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading...</p>}

      {/* Search */}
      <section>
        <h3>Search</h3>
        <input
          placeholder="Search username or email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={loadUsers} style={{ marginLeft: 8 }}>
          Reload
        </button>
      </section>

      <hr />

      {/* CREATE */}
      {canCreate() && (
        <section>
          <h3>Create User (Admin only)</h3>
          <form onSubmit={handleCreate}>
            <label>
              Username:
              <input
                required
                value={createUsername}
                onChange={(e) => setCreateUsername(e.target.value)}
              />
            </label>

            <label>
              First:
              <input
                value={createFirstName}
                onChange={(e) => setCreateFirstName(e.target.value)}
              />
            </label>

            <label>
              Last:
              <input
                value={createLastName}
                onChange={(e) => setCreateLastName(e.target.value)}
              />
            </label>

            <label>
              Email:
              <input
                required
                type="email"
                value={createEmail}
                onChange={(e) => setCreateEmail(e.target.value)}
              />
            </label>

            <label>
              Password:
              <input
                required
                type="password"
                value={createPassword}
                onChange={(e) => setCreatePassword(e.target.value)}
              />
            </label>

            <label>
              User Group:
              <select
                required
                value={createUserGroup}
                onChange={(e) => setCreateUserGroup(e.target.value)}
              >
                <option value="">-- select group --</option>
                {USER_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <button type="submit">Create</button>
            </div>
          </form>
        </section>
      )}

      <hr />

      {/* USER TABLE */}
      <section>
        <h3>User List</h3>

        <table cellPadding="8">
          <thead>
            <tr>
              <th>S.No</th>
              <th>ID</th>
              <th>Username</th>
              <th>First</th>
              <th>Last</th>
              <th>Email</th>
              <th>Group</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="8">No users found.</td>
              </tr>
            ) : (
              users.map((u, idx) => (
                <tr key={u.id}>
                  <td>{idx + 1}</td>
                  <td>{u.id}</td>

                  <td>
                    {editId === u.id ? (
                      <input
                        value={editUsername}
                        onChange={(e) => setEditUsername(e.target.value)}
                      />
                    ) : (
                      u.username
                    )}
                  </td>

                  <td>
                    {editId === u.id ? (
                      <input
                        value={editFirstName}
                        onChange={(e) => setEditFirstName(e.target.value)}
                      />
                    ) : (
                      u.first_name || ""
                    )}
                  </td>

                  <td>
                    {editId === u.id ? (
                      <input
                        value={editLastName}
                        onChange={(e) => setEditLastName(e.target.value)}
                      />
                    ) : (
                      u.last_name || ""
                    )}
                  </td>

                  <td>
                    {editId === u.id ? (
                      <input
                        value={editEmail}
                        type="email"
                        onChange={(e) => setEditEmail(e.target.value)}
                      />
                    ) : (
                      u.email
                    )}
                  </td>

                  <td>
                    {editId === u.id ? (
                      storedGroup === "admin" ? (
                        <select
                          value={editUserGroup}
                          onChange={(e) => setEditUserGroup(e.target.value)}
                        >
                          <option value="">-- select group --</option>
                          {USER_GROUPS.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      ) : (
                        u.user_group_name
                      )
                    ) : (
                      u.user_group_name
                    )}
                  </td>

                  <td>
                    {editId === u.id ? (
                      <>
                        <button onClick={saveEdit}>Save</button>
                        <button
                          style={{ marginLeft: 6 }}
                          onClick={() => {
                            setEditId(null);
                            setEditUsername("");
                            setEditFirstName("");
                            setEditLastName("");
                            setEditEmail("");
                            setEditUserGroup("");
                          }}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        {canEditRow(u) && (
                          <button onClick={() => beginEdit(u)}>Edit</button>
                        )}

                        {canDelete() && (
                          <button
                            style={{ marginLeft: 6 }}
                            onClick={() => askDelete(u.id)}
                          >
                            Delete
                          </button>
                        )}

                        <button
                          style={{ marginLeft: 6 }}
                          onClick={() => viewUserDetails(u.id)}
                        >
                          View
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      {/* Delete Confirm */}
      {showDeleteConfirm && (
        <div>
          <h4>Confirm delete</h4>
          <p>Are you sure you want to delete this user?</p>
          <button onClick={confirmDelete}>Yes</button>
          <button onClick={cancelDelete}>No</button>
        </div>
      )}

      {/* View user details */}
      {viewUser && (
        <section>
          <h3>User Details</h3>
          <p>
            <strong>ID:</strong> {viewUser.id}
          </p>
          <p>
            <strong>Username:</strong> {viewUser.username}
          </p>
          <p>
            <strong>Name:</strong>{" "}
            {(viewUser.first_name || "") + " " + (viewUser.last_name || "")}
          </p>
          <p>
            <strong>Email:</strong> {viewUser.email}
          </p>
          <p>
            <strong>Group:</strong> {viewUser.user_group_name}
          </p>

          <button onClick={() => setViewUser(null)}>Close</button>
        </section>
      )}
    </div>
  );
}
