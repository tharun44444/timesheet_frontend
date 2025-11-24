// import { useEffect, useState } from "react";

// export default function Task() {
//   const [tasks, setTasks] = useState([]);
//   const [search, setSearch] = useState("");

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [hours, setHours] = useState("");
//   const [minutes, setMinutes] = useState("");
//   const [priority, setPriority] = useState("LOW");
//   const [projectId, setProjectId] = useState("");
//   const [userId, setUserId] = useState("");
//   const [image, setImage] = useState(null);

//   const [editId, setEditId] = useState(null);
//   const [editTitle, setEditTitle] = useState("");
//   const [editDescription, setEditDescription] = useState("");
//   const [editPriority, setEditPriority] = useState("LOW");
//   const [editProgress, setEditProgress] = useState("PENDING");

//   const token = localStorage.getItem("token");

//   const loadTasks = () => {
//     fetch("http://127.0.0.1:8000/tasks/", {
//       headers: { "Authorization": `Bearer ${token}` }
//     })
//       .then(res => res.json())
//       .then(data => setTasks(data))
//       .catch(err => console.error("Task load error:", err));
//   };

//   useEffect(() => {
//     loadTasks();
//   }, []);

//   const addTask = () => {
//     if (!title.trim()) return;

//     const formData = new FormData();
//     formData.append("title", title);
//     formData.append("description", description);
//     formData.append("planned_duration_hours", hours);
//     formData.append("planned_duration_minutes", minutes);
//     formData.append("priority", priority);

//     if (projectId) formData.append("project_id", projectId);
//     if (userId) formData.append("user_id", userId);
//     if (image) formData.append("reference_image", image);

//     fetch("http://127.0.0.1:8000/tasks/", {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${token}`
//       },
//       body: formData
//     })
//       .then(res => {
//         if (!res.ok) throw new Error("Failed to create task");
//         return res.json();
//       })
//       .then(() => {
//         setTitle("");
//         setDescription("");
//         setHours("");
//         setMinutes("");
//         setPriority("LOW");
//         loadTasks();
//       })
//       .catch(err => console.error(err));
//   };

//   const startEdit = (task) => {
//     setEditId(task.id);
//     setEditTitle(task.title || "");
//     setEditDescription(task.description || "");
//     setEditPriority(task.priority);
//     setEditProgress(task.progress);
//   };

//   const saveEdit = () => {
//     fetch(`http://127.0.0.1:8000/tasks/${editId}`, {
//       method: "PUT",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         title: editTitle,
//         description: editDescription,
//         priority: editPriority,
//         progress: editProgress
//       })
//     })
//       .then(res => res.json())
//       .then(() => {
//         setEditId(null);
//         loadTasks();
//       })
//       .catch(err => console.error("Update error:", err));
//   };

//   const deleteTask = (id) => {
//     if (!window.confirm("Are you sure you want to delete this task?")) return;

//     fetch(`http://127.0.0.1:8000/tasks/${id}`, {
//       method: "DELETE",
//       headers: { "Authorization": `Bearer ${token}` }
//     })
//       .then(() => loadTasks());
//   };

//   return (
//     <div>
//       <h2>Task Management</h2>

//       <input
//         placeholder="Search tasks by title"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <hr />

//       <h3>Add Task</h3>
//       <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
//       <br />
//       <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
//       <br />

//       <input type="number" placeholder="Hours" value={hours} onChange={(e) => setHours(e.target.value)} />
//       <input type="number" placeholder="Minutes" value={minutes} onChange={(e) => setMinutes(e.target.value)} />

//       <br />

//       <select value={priority} onChange={(e) => setPriority(e.target.value)}>
//         <option value="LOW">LOW</option>
//         <option value="MEDIUM">MEDIUM</option>
//         <option value="HIGH">HIGH</option>
//       </select>

//       <br />
//       <input type="file" onChange={(e) => setImage(e.target.files[0])} />

//       <br />
//       <button onClick={addTask}>Add Task</button>

//       <hr />

//       <h3>Task List</h3>

//       <table >
//         <thead>
//           <tr>
//             <th>S/N</th>
//             <th>Identifier</th>
//             <th>Title</th>
//             <th>Priority</th>
//             <th>Progress</th>
//             <th>Planned</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>

//           {tasks
//             .filter(t => t.title?.toLowerCase().includes(search.toLowerCase()))
//             .map((task, index) => (
//             <tr key={task.id}>

//               <td>{index + 1}</td>
//               <td>{task.identifier}</td>

//               <td>
//                 {editId === task.id ? (
//                   <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
//                 ) : task.title}
//               </td>

//               <td>
//                 {editId === task.id ? (
//                   <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
//                     <option value="LOW">LOW</option>
//                     <option value="MEDIUM">MEDIUM</option>
//                     <option value="HIGH">HIGH</option>
//                   </select>
//                 ) : task.priority}
//               </td>

//               <td>
//                 {editId === task.id ? (
//                   <select value={editProgress} onChange={(e) => setEditProgress(e.target.value)}>
//                     <option value="PENDING">PENDING</option>
//                     <option value="COMPLETED">COMPLETED</option>
//                     <option value="REJECTED">REJECTED</option>
//                   </select>
//                 ) : task.progress}
//               </td>

//               <td>
//                 {(task.planned_duration_hours || 0) + "h : " +
//                  (task.planned_duration_minutes || 0) + "m"}
//               </td>

//               <td>
//                 {editId === task.id ? (
//                   <>
//                     <button onClick={saveEdit}>Save</button>
//                     <button onClick={() => setEditId(null)}>Cancel</button>
//                   </>
//                 ) : (
//                   <>
//                     <button onClick={() => startEdit(task)}>Edit</button>
//                     <button onClick={() => deleteTask(task.id)}>Delete</button>
//                   </>
//                 )}
//               </td>
//             </tr>
//           ))}

//         </tbody>
//       </table>
//     </div>
//   );
// }



// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";


// export default function Task() {
//   const token = localStorage.getItem("token");
//   const navigate = useNavigate();

//   const [tasks, setTasks] = useState([]);
//   const [projects, setProjects] = useState([]);
//   const [users, setUsers] = useState([]);

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [plannedHours, setPlannedHours] = useState("");
//   const [plannedMinutes, setPlannedMinutes] = useState("");
//   const [priority, setPriority] = useState("LOW");
//   const [projectIdCreate, setProjectIdCreate] = useState("");
//   const [userIdCreate, setUserIdCreate] = useState("");
//   const [imageFile, setImageFile] = useState(null);

//   const [editId, setEditId] = useState(null);
//   const [editTitle, setEditTitle] = useState("");
//   const [editDescription, setEditDescription] = useState("");
//   const [editPlannedHours, setEditPlannedHours] = useState("");
//   const [editPlannedMinutes, setEditPlannedMinutes] = useState("");
//   const [editPriority, setEditPriority] = useState("LOW");
//   const [editProgress, setEditProgress] = useState("PENDING");

//   const [filterProjectId, setFilterProjectId] = useState("");
//   const [filterUserId, setFilterUserId] = useState("");
//   const [filterPriority, setFilterPriority] = useState("");
//   const [filterProgress, setFilterProgress] = useState("");
//   const [searchTitle, setSearchTitle] = useState("");

//   const [showDeletePopup, setShowDeletePopup] = useState(false);
//   const [deleteTaskId, setDeleteTaskId] = useState(null);

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState(""); 
//   const [error, setError] = useState(""); 

//   const authHeaders = () => ({ Authorization: `Bearer ${token}` });

//   useEffect(() => {
//     fetchProjects();
//     fetchUsers();
//     fetchTasks();
//   }, []);

//   useEffect(() => {
//     fetchTasks();
//   }, [filterProjectId, filterUserId, filterPriority, filterProgress, searchTitle]);

//   async function fetchTasks() {
//     setLoading(true);
//     setError("");
//     try {
//       const params = new URLSearchParams();
//       if (filterProjectId) params.append("project_id", filterProjectId);
//       if (filterPriority) params.append("progress", filterPriority); 
//       if (filterUserId) {
//         const u = users.find((x) => String(x.id) === String(filterUserId));
//         if (u && u.username) params.append("username", u.username);
//       }
//       const urlBase = `http://127.0.0.1:8000/tasks`;
//       const url = params.toString() ? `${urlBase}?${params.toString()}` : urlBase;

//       const res = await fetch(url, { headers: authHeaders() });
//       if (!res.ok) {
//         throw new Error(`Failed to load tasks (${res.status})`);
//       }
//       let data = await res.json();

//       if (filterPriority) {
//         data = data.filter((t) => String(t.priority).toUpperCase() === String(filterPriority).toUpperCase());
//       }
//       if (searchTitle && searchTitle.trim()) {
//         data = data.filter((t) => (t.title || "").toLowerCase().includes(searchTitle.toLowerCase()));
//       }

//       setTasks(data);
//     } catch (err) {
//       console.error(err);
//       setError(String(err.message || err));
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function fetchProjects() {
//     try {
//       const res = await fetch("http://127.0.0.1:8000/projects/", { headers: authHeaders() });
//       if (!res.ok) return; 
//       const data = await res.json();
//       setProjects(data);
//     } catch (e) {
//       console.warn("Could not load projects:", e.message || e);
//     }
//   }

//   async function fetchUsers() {
//     try {
//       const res = await fetch("http://127.0.0.1:8000/users/", { headers: authHeaders() });
//       if (!res.ok) return;
//       const data = await res.json();
//       setUsers(data);
//     } catch (e) {
//       console.warn("Could not load users:", e.message || e);
//     }
//   }


//   async function handleCreate(e) {
//     e?.preventDefault?.();
//     setError("");
//     setMessage("");
//     if (!title.trim()) {
//       setError("Title is required.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("title", title);
//     if (description) formData.append("description", description);
//     if (plannedHours !== "") formData.append("planned_duration_hours", String(plannedHours));
//     if (plannedMinutes !== "") formData.append("planned_duration_minutes", String(plannedMinutes));
//     formData.append("priority", priority);
//     if (projectIdCreate) formData.append("project_id", String(projectIdCreate));
//     if (userIdCreate) formData.append("user_id", String(userIdCreate));
//     if (imageFile) formData.append("reference_image", imageFile);

//     setLoading(true);
//     try {
//       const res = await fetch("http://127.0.0.1:8000/tasks/", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       if (!res.ok) {
//         const txt = await res.text().catch(() => "");
//         throw new Error(`Create failed (${res.status}) ${txt}`);
//       }

//       const created = await res.json();
//       setMessage("Task created successfully.");
//       setTitle("");
//       setDescription("");
//       setPlannedHours("");
//       setPlannedMinutes("");
//       setPriority("LOW");
//       setProjectIdCreate("");
//       setUserIdCreate("");
//       setImageFile(null);
//       await fetchTasks();
//     } catch (err) {
//       console.error(err);
//       setError(String(err.message || err));
//     } finally {
//       setLoading(false);
//     }
//   }

//   function beginEdit(task) {
//     setEditId(task.id);
//     setEditTitle(task.title || "");
//     setEditDescription(task.description || "");
//     setEditPlannedHours(task.planned_duration_hours ?? "");
//     setEditPlannedMinutes(task.planned_duration_minutes ?? "");
//     setEditPriority(task.priority ?? "LOW");
//     setEditProgress(task.progress ?? "PENDING");
//     setMessage("");
//     setError("");
//   }

//   async function saveEdit() {
//     if (!editId) return;
//     setLoading(true);
//     setError("");
//     try {
//       const body = {
//         title: editTitle,
//         description: editDescription,
//         planned_duration_hours: editPlannedHours === "" ? null : Number(editPlannedHours),
//         planned_duration_minutes: editPlannedMinutes === "" ? null : Number(editPlannedMinutes),
//         priority: editPriority,
//         progress: editProgress,
//       };

//       const res = await fetch(`http://127.0.0.1:8000/tasks/${editId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(body),
//       });

//       if (!res.ok) {
//         const txt = await res.text().catch(() => "");
//         throw new Error(`Update failed (${res.status}) ${txt}`);
//       }

//       await res.json();
//       setMessage("Task updated.");
//       setEditId(null);
//       await fetchTasks();
//     } catch (err) {
//       console.error(err);
//       setError(String(err.message || err));
//     } finally {
//       setLoading(false);
//     }
//   }

  
//   function askDelete(id) {
//     setDeleteTaskId(id);
//     setShowDeletePopup(true);
//     setMessage("");
//     setError("");
//   }

//   async function confirmDelete() {
//     if (!deleteTaskId) return;
//     setLoading(true);
//     setError("");
//     try {
//       const res = await fetch(`http://127.0.0.1:8000/tasks/${deleteTaskId}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       if (!res.ok) {
//         const txt = await res.text().catch(() => "");
//         throw new Error(`Delete failed (${res.status}) ${txt}`);
//       }
//       setMessage("Task deleted.");
//       setShowDeletePopup(false);
//       setDeleteTaskId(null);
//       await fetchTasks();
//     } catch (err) {
//       console.error(err);
//       setError(String(err.message || err));
//     } finally {
//       setLoading(false);
//     }
//   }

//   function cancelDelete() {
//     setShowDeletePopup(false);
//     setDeleteTaskId(null);
//   }

  
//   function imageUrl(path) {
//     if (!path) return null;
//     if (path.startsWith("http://") || path.startsWith("https://")) return path;
//     return `http://127.0.0.1:8000/${path}`; 
//   }


//   return (
//     <div>
//       <h2>Task Management</h2>

      
//       {message && <p style={{ color: "green" }}>{message}</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {loading && <p>Loading...</p>}

      
//       <div>
//         <strong>Filters</strong>
//         <br />
//         <label>
//           Project:
//           <select value={filterProjectId} onChange={(e) => setFilterProjectId(e.target.value)}>
//             <option value="">All</option>
//             {projects.map((p) => (
//               <option key={p.id} value={p.id}>{p.name || p.id}</option>
//             ))}
//           </select>
//         </label>

//         <label style={{ marginLeft: 8 }}>
//           User:
//           <select value={filterUserId} onChange={(e) => setFilterUserId(e.target.value)}>
//             <option value="">All</option>
//             {users.map((u) => (
//               <option key={u.id} value={u.id}>{u.username || u.email || u.id}</option>
//             ))}
//           </select>
//         </label>

//         <label style={{ marginLeft: 8 }}>
//           Priority:
//           <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
//             <option value="">All</option>
//             <option value="LOW">LOW</option>
//             <option value="MEDIUM">MEDIUM</option>
//             <option value="HIGH">HIGH</option>
//           </select>
//         </label>

//         <label style={{ marginLeft: 8 }}>
//           Progress:
//           <select value={filterProgress} onChange={(e) => setFilterProgress(e.target.value)}>
//             <option value="">All</option>
//             <option value="PENDING">PENDING</option>
//             <option value="COMPLETED">COMPLETED</option>
//             <option value="REJECTED">REJECTED</option>
//           </select>
//         </label>

//         <label style={{ marginLeft: 8 }}>
//           Search Title:
//           <input
//             placeholder="search by title"
//             value={searchTitle}
//             onChange={(e) => setSearchTitle(e.target.value)}
//           />
//         </label>

//         <button style={{ marginLeft: 8 }} onClick={() => { setFilterProjectId(""); setFilterUserId(""); setFilterPriority(""); setFilterProgress(""); setSearchTitle(""); }}>
//           Clear Filters
//         </button>
//       </div>

//       <hr />

      
//       <div>
//         <h3>Create Task</h3>
//         <form onSubmit={(e) => { e.preventDefault(); handleCreate(e); }}>
//           <div>
//             <label>Title (required): </label><br />
//             <input value={title} onChange={(e) => setTitle(e.target.value)} required />
//           </div>

//           <div>
//             <label>Description:</label><br />
//             <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
//           </div>

//           <div>
//             <label>Planned Hours:</label>
//             <input type="number" min="0" value={plannedHours} onChange={(e) => setPlannedHours(e.target.value)} />
//             <label style={{ marginLeft: 8 }}>Planned Minutes:</label>
//             <input type="number" min="0" value={plannedMinutes} onChange={(e) => setPlannedMinutes(e.target.value)} />
//           </div>

//           <div>
//             <label>Priority:</label>
//             <select value={priority} onChange={(e) => setPriority(e.target.value)}>
//               <option value="LOW">LOW</option>
//               <option value="MEDIUM">MEDIUM</option>
//               <option value="HIGH">HIGH</option>
//             </select>
//           </div>

//           <div>
//             <label>Project:</label>
//             <select value={projectIdCreate} onChange={(e) => setProjectIdCreate(e.target.value)}>
//               <option value="">(none)</option>
//               {projects.map((p) => <option key={p.id} value={p.id}>{p.name || p.id}</option>)}
//             </select>
//           </div>

//           <div>
//             <label>Assign to User:</label>
//             <select value={userIdCreate} onChange={(e) => setUserIdCreate(e.target.value)}>
//               <option value="">(me / default)</option>
//               {users.map((u) => <option key={u.id} value={u.id}>{u.username || u.email || u.id}</option>)}
//             </select>
//           </div>

//           <div>
//             <label>Reference Image:</label>
//             <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />
//           </div>

//           <div style={{ marginTop: 8 }}>
//             <button type="submit">Create Task</button>
//           </div>
//         </form>
//       </div>

//       <hr />

      
//       <div>
//         <h3>Task List</h3>
//         <table cellPadding="6">
//           <thead>
//             <tr>
//               <th>S/N</th>
//               <th>ID</th>
//               <th>Identifier</th>
//               <th>Project ID</th>
//               <th>User ID</th>
//               <th>Title</th>
//               <th>Description</th>
//               <th>Image</th>
//               <th>Planned H</th>
//               <th>Planned M</th>
//               <th>Priority</th>
//               <th>Progress</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {tasks.length === 0 ? (
//               <tr><td colSpan="13">No tasks found.</td></tr>
//             ) : tasks.map((task, idx) => (
//               <tr key={task.id}>
//                 <td>{idx + 1}</td>
//                 <td>{task.id}</td>
//                 <td>{task.identifier}</td>
//                 <td>{task.project_id ?? ""}</td>
//                 <td>{task.user_id ?? ""}</td>

//                 <td>
//                   {editId === task.id ? (
//                     <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
//                   ) : task.title}
//                 </td>

//                 <td>
//                   {editId === task.id ? (
//                     <textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
//                   ) : task.description}
//                 </td>

//                 <td>
//                   {task.reference_image ? (
//                     <img src={imageUrl(task.reference_image)} alt="ref" width="80" />
//                   ) : "No Image"}
//                 </td>

//                 <td>
//                   {editId === task.id ? (
//                     <input type="number" min="0" value={editPlannedHours} onChange={(e) => setEditPlannedHours(e.target.value)} />
//                   ) : (task.planned_duration_hours ?? 0)}
//                 </td>

//                 <td>
//                   {editId === task.id ? (
//                     <input type="number" min="0" value={editPlannedMinutes} onChange={(e) => setEditPlannedMinutes(e.target.value)} />
//                   ) : (task.planned_duration_minutes ?? 0)}
//                 </td>

//                 <td>
//                   {editId === task.id ? (
//                     <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
//                       <option value="LOW">LOW</option>
//                       <option value="MEDIUM">MEDIUM</option>
//                       <option value="HIGH">HIGH</option>
//                     </select>
//                   ) : (task.priority ?? "")}
//                 </td>

//                 <td>
//                   {editId === task.id ? (
//                     <select value={editProgress} onChange={(e) => setEditProgress(e.target.value)}>
//                       <option value="PENDING">PENDING</option>
//                       <option value="COMPLETED">COMPLETED</option>
//                       <option value="REJECTED">REJECTED</option>
//                     </select>
//                   ) : (task.progress ?? "")}
//                 </td>

//                 <td>
//                   {editId === task.id ? (
//                     <>
//                       <button onClick={saveEdit}>Save</button>
//                       <button onClick={() => setEditId(null)}>Cancel</button>
//                     </>
//                   ) : (
//                     <>
//                       <button onClick={() => beginEdit(task)}>Edit</button>
//                       <button onClick={() => askDelete(task.id)}>Delete</button>
//                       <button onClick={() => navigate(`/tasks/${task.id}`)}>View</button>
//                     </>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {showDeletePopup && (
//         <div>
//           <h4>Are you sure you want to delete this task?</h4>
//           <button onClick={confirmDelete}>Yes</button>
//           <button onClick={cancelDelete}>No</button>
//         </div>
//       )}
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Task() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [plannedHours, setPlannedHours] = useState("");
  const [plannedMinutes, setPlannedMinutes] = useState("");
  const [priority, setPriority] = useState("LOW");
  const [projectIdCreate, setProjectIdCreate] = useState("");
  const [userIdCreate, setUserIdCreate] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPlannedHours, setEditPlannedHours] = useState("");
  const [editPlannedMinutes, setEditPlannedMinutes] = useState("");
  const [editPriority, setEditPriority] = useState("LOW");
  const [editProgress, setEditProgress] = useState("PENDING");

  const [filterProjectId, setFilterProjectId] = useState("");
  const [filterUserId, setFilterUserId] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [filterProgress, setFilterProgress] = useState("");
  const [searchTitle, setSearchTitle] = useState("");

  const [viewTask, setViewTask] = useState(null);

  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  const authHeaders = () => ({ Authorization: `Bearer ${token}` });

  useEffect(() => {
    fetchProjects();
    fetchUsers();
    fetchTasks();
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [filterProjectId, filterUserId, filterPriority, filterProgress, searchTitle]);

  async function fetchTasks() {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (filterProjectId) params.append("project_id", filterProjectId);
      if (filterProgress) params.append("progress", filterProgress);
      if (filterUserId) {
        const u = users.find((x) => String(x.id) === String(filterUserId));
        if (u && u.username) params.append("username", u.username);
      }
      const base = `http://127.0.0.1:8000/tasks`;
      const url = params.toString() ? `${base}?${params.toString()}` : base;
      const res = await fetch(url, { headers: authHeaders() });
      if (!res.ok) throw new Error(`Failed to load tasks (${res.status})`);
      let data = await res.json();

      if (filterPriority) {
        data = data.filter((t) => String(t.priority).toUpperCase() === String(filterPriority).toUpperCase());
      }
      if (searchTitle && searchTitle.trim()) {
        data = data.filter((t) => (t.title || "").toLowerCase().includes(searchTitle.toLowerCase()));
      }

      setTasks(data);
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  async function fetchProjects() {
    try {
      const res = await fetch("http://127.0.0.1:8000/projects/", { headers: authHeaders() });
      if (!res.ok) return;
      const data = await res.json();
      setProjects(data);
    } catch (e) {
      console.warn("Could not load projects:", e);
    }
  }

  async function fetchUsers() {
    try {
      const res = await fetch("http://127.0.0.1:8000/users/", { headers: authHeaders() });
      if (!res.ok) return;
      const data = await res.json();
      setUsers(data);
    } catch (e) {
      console.warn("Could not load users:", e);
    }
  }

  function imageUrl(path) {
    if (!path) return null;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `http://127.0.0.1:8000/${path}`;
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    if (description) formData.append("description", description);
    if (plannedHours !== "") formData.append("planned_duration_hours", String(plannedHours));
    if (plannedMinutes !== "") formData.append("planned_duration_minutes", String(plannedMinutes));
    formData.append("priority", priority);
    if (projectIdCreate) formData.append("project_id", String(projectIdCreate));
    if (userIdCreate) formData.append("user_id", String(userIdCreate));
    if (imageFile) formData.append("reference_image", imageFile);

    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/tasks/", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Create failed (${res.status}) ${txt}`);
      }
      await res.json();
      setMessage("Task created successfully.");
      setTitle("");
      setDescription("");
      setPlannedHours("");
      setPlannedMinutes("");
      setPriority("LOW");
      setProjectIdCreate("");
      setUserIdCreate("");
      setImageFile(null);
      await fetchTasks();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function beginEdit(task) {
    setEditId(task.id);
    setEditTitle(task.title || "");
    setEditDescription(task.description || "");
    setEditPlannedHours(task.planned_duration_hours ?? "");
    setEditPlannedMinutes(task.planned_duration_minutes ?? "");
    setEditPriority(task.priority ?? "LOW");
    setEditProgress(task.progress ?? "PENDING");
    setMessage("");
    setError("");
  }

  async function saveEdit() {
    if (!editId) return;
    setLoading(true);
    setError("");
    try {
      const body = {
        title: editTitle,
        description: editDescription,
        planned_duration_hours: editPlannedHours === "" ? null : Number(editPlannedHours),
        planned_duration_minutes: editPlannedMinutes === "" ? null : Number(editPlannedMinutes),
        priority: editPriority,
        progress: editProgress,
      };

      const res = await fetch(`http://127.0.0.1:8000/tasks/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Update failed (${res.status}) ${txt}`);
      }
      await res.json();
      setMessage("Task updated.");
      setEditId(null);
      await fetchTasks();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function askDelete(id) {
    setDeleteTaskId(id);
    setShowDeletePopup(true);
    setMessage("");
    setError("");
  }

  async function confirmDelete() {
    if (!deleteTaskId) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`http://127.0.0.1:8000/tasks/${deleteTaskId}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Delete failed (${res.status}) ${txt}`);
      }
      setMessage("Task deleted.");
      setShowDeletePopup(false);
      setDeleteTaskId(null);
      await fetchTasks();
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  function cancelDelete() {
    setShowDeletePopup(false);
    setDeleteTaskId(null);
  }

  async function viewTaskDetails(taskId) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`http://127.0.0.1:8000/tasks/${taskId}`, {
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error(`Failed to fetch task (${res.status})`);
      const data = await res.json();
      setViewTask(data);
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Tasks</h2>

      {message && <p>{message}</p>}
      {error && <p>{error}</p>}
      {loading && <p>Loading...</p>}

      <section aria-labelledby="filters-heading">
        <h3 id="filters-heading">Filters & Search</h3>

        <label>
          Project:
          <select
            aria-label="Filter by project"
            value={filterProjectId}
            onChange={(e) => setFilterProjectId(e.target.value)}
          >
            <option value="">All</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name || p.id}
              </option>
            ))}
          </select>
        </label>

        <label>
          User:
          <select
            aria-label="Filter by user"
            value={filterUserId}
            onChange={(e) => setFilterUserId(e.target.value)}
          >
            <option value="">All</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.username || u.email || u.id}
              </option>
            ))}
          </select>
        </label>

        <label>
          Priority:
          <select
            aria-label="Filter by priority"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="">All</option>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </label>

        <label>
          Progress:
          <select
            aria-label="Filter by progress"
            value={filterProgress}
            onChange={(e) => setFilterProgress(e.target.value)}
          >
            <option value="">All</option>
            <option value="PENDING">PENDING</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </label>

        <label>
          Search title:
          <input
            aria-label="Search tasks by title"
            placeholder="Enter title"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </label>

        <button onClick={fetchTasks}>Apply</button>
        <button
          onClick={() => {
            setFilterProjectId("");
            setFilterUserId("");
            setFilterPriority("");
            setFilterProgress("");
            setSearchTitle("");
          }}
        >
          Clear
        </button>
      </section>

      <hr />

      <section aria-labelledby="create-heading">
        <h3 id="create-heading">Create Task</h3>
        <form onSubmit={handleCreate}>
          <label>
            Title:
            <input
              aria-label="Task title"
              placeholder="Task title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label>
            Description:
            <textarea
              aria-label="Task description"
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          <label>
            Planned Hours:
            <input
              aria-label="Planned hours"
              type="number"
              min="0"
              placeholder="Hours"
              value={plannedHours}
              onChange={(e) => setPlannedHours(e.target.value)}
            />
          </label>

          <label>
            Planned Minutes:
            <input
              aria-label="Planned minutes"
              type="number"
              min="0"
              placeholder="Minutes"
              value={plannedMinutes}
              onChange={(e) => setPlannedMinutes(e.target.value)}
            />
          </label>

          <label>
            Priority:
            <select
              aria-label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </label>

          <label>
            Project:
            <select
              aria-label="Assign to project"
              value={projectIdCreate}
              onChange={(e) => setProjectIdCreate(e.target.value)}
            >
              <option value="">(none)</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name || p.id}
                </option>
              ))}
            </select>
          </label>

          <label>
            Assign to user:
            <select
              aria-label="Assign to user"
              value={userIdCreate}
              onChange={(e) => setUserIdCreate(e.target.value)}
            >
              <option value="">(me/default)</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.username || u.email || u.id}
                </option>
              ))}
            </select>
          </label>

          <label>
            Reference image:
            <input
              aria-label="Reference image"
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
            />
          </label>

          <button type="submit">Create Task</button>
        </form>
      </section>

      <hr />

      <section aria-labelledby="list-heading">
        <h3 id="list-heading">Task List</h3>

        <table cellPadding="6">
          <thead>
            <tr>
              <th>S.No</th>
              <th>ID</th>
              <th>Identifier</th>
              <th>Project ID</th>
              <th>User ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Image</th>
              <th>Planned Hours</th>
              <th>Planned Minutes</th>
              <th>Priority</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="13">No tasks found.</td>
              </tr>
            ) : (
              tasks.map((task, index) => (
                <tr key={task.id}>
                  <td>{index + 1}</td>
                  <td>{task.id}</td>
                  <td>{task.identifier}</td>
                  <td>{task.project_id ?? ""}</td>
                  <td>{task.user_id ?? ""}</td>
                  <td>
                    {editId === task.id ? (
                      <input
                        aria-label="Edit title"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                      />
                    ) : (
                      task.title
                    )}
                  </td>
                  <td>
                    {editId === task.id ? (
                      <textarea
                        aria-label="Edit description"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                      />
                    ) : (
                      task.description
                    )}
                  </td>
                  <td>
                    {task.reference_image ? (
                      <img src={imageUrl(task.reference_image)} alt="task ref" width="80" />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td>
                    {editId === task.id ? (
                      <input
                        aria-label="Edit planned hours"
                        type="number"
                        min="0"
                        value={editPlannedHours}
                        onChange={(e) => setEditPlannedHours(e.target.value)}
                      />
                    ) : (
                      task.planned_duration_hours ?? 0
                    )}
                  </td>
                  <td>
                    {editId === task.id ? (
                      <input
                        aria-label="Edit planned minutes"
                        type="number"
                        min="0"
                        value={editPlannedMinutes}
                        onChange={(e) => setEditPlannedMinutes(e.target.value)}
                      />
                    ) : (
                      task.planned_duration_minutes ?? 0
                    )}
                  </td>
                  <td>
                    {editId === task.id ? (
                      <select
                        aria-label="Edit priority"
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                      >
                        <option value="LOW">LOW</option>
                        <option value="MEDIUM">MEDIUM</option>
                        <option value="HIGH">HIGH</option>
                      </select>
                    ) : (
                      task.priority
                    )}
                  </td>
                  <td>
                    {editId === task.id ? (
                      <select
                        aria-label="Edit progress"
                        value={editProgress}
                        onChange={(e) => setEditProgress(e.target.value)}
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="REJECTED">REJECTED</option>
                      </select>
                    ) : (
                      task.progress
                    )}
                  </td>
                  <td>
                    {editId === task.id ? (
                      <>
                        <button onClick={saveEdit}>Save</button>
                        <button onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => beginEdit(task)}>Edit</button>
                        <button onClick={() => askDelete(task.id)}>Delete</button>
                        <button onClick={() => viewTaskDetails(task.id)}>View</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      {showDeletePopup && (
        <div role="dialog" aria-modal="true" aria-labelledby="delete-heading">
          <h4 id="delete-heading">Are you sure you want to delete this task?</h4>
          <button onClick={confirmDelete}>Yes</button>
          <button onClick={cancelDelete}>No</button>
        </div>
      )}

      {viewTask && (
        <section aria-labelledby="view-heading">
          <h3 id="view-heading">Task Details</h3>
          <p><strong>ID:</strong> {viewTask.id}</p>
          <p><strong>Identifier:</strong> {viewTask.identifier}</p>
          <p><strong>Project ID:</strong> {viewTask.project_id}</p>
          <p><strong>User ID:</strong> {viewTask.user_id}</p>
          <p><strong>Title:</strong> {viewTask.title}</p>
          <p><strong>Description:</strong> {viewTask.description}</p>
          <p><strong>Planned:</strong> {`${viewTask.planned_duration_hours || 0} Hrs ${viewTask.planned_duration_minutes || 0} Mins`}</p>
          <p><strong>Priority:</strong> {viewTask.priority}</p>
          <p><strong>Progress:</strong> {viewTask.progress}</p>
          <p><strong>Created At:</strong> {viewTask.created_at}</p>
          {viewTask.reference_image && (
            <div>
              <strong>Image:</strong><br />
              <img src={imageUrl(viewTask.reference_image)} alt="task reference" width="300" />
            </div>
          )}
          <div>
            <button onClick={() => setViewTask(null)}>Close</button>
          </div>
        </section>
      )}
    </div>
  );
}
