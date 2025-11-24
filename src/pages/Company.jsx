// import { useEffect, useState } from "react";

// export default function Company() {
//   const [companies, setCompanies] = useState([]);
//   const [filtered, setFiltered] = useState([]); 
//   const [searchTerm, setSearchTerm] = useState("");
//   const [newName, setNewName] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [editName, setEditName] = useState("");

//   const token = localStorage.getItem("token");

//   const loadCompanies = () => {
//     fetch("http://127.0.0.1:8000/companies/", {
//       headers: {
//         "Authorization": `Bearer ${token}`
//       }
//     })
//       .then(res => res.json())
//       .then(data => {
//         setCompanies(data);
//         setFiltered(data); 
//       })
//       .catch(err => console.error("Error loading companies:", err));
//   };

//   useEffect(() => {
//     loadCompanies();
//   }, []);

//   const handleSearch = () => {
//     if (!searchTerm.trim()) {
//       setFiltered(companies);
//       return;
//     }

//     const result = companies.filter(c =>
//       c.name.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     setFiltered(result);
//   };

//   const addCompany = () => {
//     if (!newName.trim()) return;

//     fetch("http://127.0.0.1:8000/companies/", {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ name: newName })
//     })
//       .then(res => {
//         if (!res.ok) throw new Error("Failed to add company");
//         setNewName("");
//         loadCompanies();
//       })
//       .catch(err => console.error(err));
//   };

//   const startEdit = (company) => {
//     setEditId(company.id);
//     setEditName(company.name);
//   };

//   const saveEdit = () => {
//     fetch(`http://127.0.0.1:8000/companies/${editId}`, {
//       method: "PUT",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ name: editName })
//     })
//       .then(res => {
//         if (!res.ok) throw new Error("Failed to update company");
//         setEditId(null);
//         loadCompanies();
//       })
//       .catch(err => console.error(err));
//   };

//   const deleteCompany = (id) => {
//     fetch(`http://127.0.0.1:8000/companies/${id}`, {
//       method: "DELETE",
//       headers: {
//         "Authorization": `Bearer ${token}`
//       }
//     })
//       .then(() => loadCompanies())
//       .catch(err => console.error("Delete Error:", err));
//   };

//   return (
//     <div>
//       <h2>Company List</h2>

//       <h3>Search Company</h3>
//       <input
//         placeholder="Search company..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />
//       <button onClick={handleSearch}>Search</button>

//       {filtered.length === 0 && (
//         <p style={{ color: "red" }}>
//           No companies found.
//         </p>
//       )}

//       <hr />

//       <h3>Add New Company</h3>
//       <input
//         placeholder="Company name"
//         value={newName}
//         onChange={(e) => setNewName(e.target.value)}
//       />
//       <button onClick={addCompany}>Add</button>

//       <hr />

//       <h3>Company List</h3>
//       <ul>
//         {filtered.map(company => (
//           <li key={company.id}>
//             {editId === company.id ? (
//               <>
//                 <input
//                   value={editName}
//                   onChange={(e) => setEditName(e.target.value)}
//                 />
//                 <button onClick={saveEdit}>Save</button>
//                 <button onClick={() => setEditId(null)}>Cancel</button>
//               </>
//             ) : (
//               <>
//                 {company.name}
//                 <button onClick={() => startEdit(company)}>Edit</button>
//                 <button onClick={() => deleteCompany(company.id)}>Delete</button>
//               </>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";

// export default function Company() {
//   const [companies, setCompanies] = useState([]);
//   const [filtered, setFiltered] = useState([]);

//   const [searchText, setSearchText] = useState("");
//   const [statusFilter, setStatusFilter] = useState("active");
//   const [sortOption, setSortOption] = useState("az");

//   const [newName, setNewName] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [editName, setEditName] = useState("");

//   const token = localStorage.getItem("token");

//   const loadCompanies = () => {
//     fetch("http://127.0.0.1:8000/companies/all?include_deleted=true", {
//       headers: { "Authorization": `Bearer ${token}` }
//     })
//       .then(res => res.json())
//       .then(data => {
//         setCompanies(data);
//         setFiltered(data);
//       });
//   };

//   useEffect(() => {
//     loadCompanies();
//   }, []);

//   // 🚀 ADVANCED SEARCH + FILTER + SORT
//   useEffect(() => {
//     let data = [...companies];

//     // 1️⃣ Search by name
//     if (searchText.trim()) {
//       data = data.filter(c =>
//         c.name.toLowerCase().includes(searchText.toLowerCase())
//       );
//     }

//     // 2️⃣ Status filter
//     if (statusFilter === "active") {
//       data = data.filter(c => c.is_active);
//     } else if (statusFilter === "deleted") {
//       data = data.filter(c => !c.is_active);
//     }

//     // 3️⃣ Sorting
//     if (sortOption === "az") {
//       data.sort((a, b) => a.name.localeCompare(b.name));
//     } else if (sortOption === "za") {
//       data.sort((a, b) => b.name.localeCompare(a.name));
//     } else if (sortOption === "newest") {
//       data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
//     } else if (sortOption === "oldest") {
//       data.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
//     }

//     setFiltered(data);
//   }, [searchText, statusFilter, sortOption, companies]);


//   // CRUD operations --------------

//   const addCompany = () => {
//     fetch("http://127.0.0.1:8000/companies/", {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ name: newName })
//     })
//       .then(() => {
//         setNewName("");
//         loadCompanies();
//       });
//   };

//   const startEdit = (c) => {
//     setEditId(c.id);
//     setEditName(c.name);
//   };

//   const saveEdit = () => {
//     fetch(`http://127.0.0.1:8000/companies/${editId}`, {
//       method: "PUT",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ name: editName })
//     })
//       .then(() => {
//         setEditId(null);
//         loadCompanies();
//       });
//   };

//   const deleteCompany = (id) => {
//     fetch(`http://127.0.0.1:8000/companies/${id}`, {
//       method: "DELETE",
//       headers: { "Authorization": `Bearer ${token}` }
//     })
//       .then(() => loadCompanies());
//   };

//   const restoreCompany = (id) => {
//     fetch(`http://127.0.0.1:8000/companies/${id}/restore`, {
//       method: "PUT",
//       headers: { "Authorization": `Bearer ${token}` }
//     })
//       .then(() => loadCompanies());
//   };

//   return (
//     <div>
//       <h2>Advanced Company Management</h2>

//       <input
//         placeholder="Search companies..."
//         value={searchText}
//         onChange={(e) => setSearchText(e.target.value)}
//       />

//       <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
//         <option value="active">Active</option>
//         <option value="deleted">Deleted</option>
//         <option value="all">All</option>
//       </select>

//       <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
//         <option value="az">A → Z</option>
//         <option value="za">Z → A</option>
//         <option value="newest">Newest First</option>
//         <option value="oldest">Oldest First</option>
//       </select>

//       <hr />

//       <input
//         placeholder="New Company Name"
//         value={newName}
//         onChange={(e) => setNewName(e.target.value)}
//       />
//       <button onClick={addCompany}>Add</button>

//       <hr />

//       <ul>
//         {filtered.map(company => (
//           <li key={company.id}>
//             {editId === company.id ? (
//               <>
//                 <input
//                   value={editName}
//                   onChange={(e) => setEditName(e.target.value)}
//                 />
//                 <button onClick={saveEdit}>Save</button>
//                 <button onClick={() => setEditId(null)}>Cancel</button>
//               </>
//             ) : (
//               <>
//                 {company.name}
//                 {company.is_active ? (
//                   <>
//                     <button onClick={() => startEdit(company)}>Edit</button>
//                     <button onClick={() => deleteCompany(company.id)}>Delete</button>
//                   </>
//                 ) : (
//                   <>
//                     <span style={{ color: "red" }}> (Deleted)</span>
//                     <button onClick={() => restoreCompany(company.id)}>Restore</button>
//                   </>
//                 )}
//               </>
//             )}
//           </li>
//         ))}
//       </ul>

//       {filtered.length === 0 && <p>No companies found.</p>}
//     </div>
//   );
// }



// import { useEffect, useState } from "react";

// export default function Company() {
//   const [companies, setCompanies] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");

//   const [newName, setNewName] = useState("");
//   const [editId, setEditId] = useState(null);
//   const [editName, setEditName] = useState("");

 
//   const [showPopup, setShowPopup] = useState(false);
//   const [deleteId, setDeleteId] = useState(null);

//   const token = localStorage.getItem("token");

//   const loadCompanies = () => {
//     fetch("http://127.0.0.1:8000/companies/", {
//       headers: {
//         "Authorization": `Bearer ${token}`
//       }
//     })
//       .then(res => res.json())
//       .then(data => {
//         setCompanies(data);
//         setFiltered(data); 
//       })
//       .catch(err => console.error("Error loading companies:", err));
//   };

//   useEffect(() => {
//     loadCompanies();
//   }, []);

//   const handleSearch = () => {
//     if (!searchTerm.trim()) {
//       setFiltered(companies);
//       return;
//     }

//     const result = companies.filter(c =>
//       c.name.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     setFiltered(result);
//   };

//   const addCompany = () => {
//     if (!newName.trim()) return;

//     fetch("http://127.0.0.1:8000/companies/", {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ name: newName })
//     })
//       .then(res => {
//         if (!res.ok) throw new Error("Failed to add company");
//         setNewName("");
//         loadCompanies();
//       })
//       .catch(err => console.error(err));
//   };

//   const startEdit = (company) => {
//     setEditId(company.id);
//     setEditName(company.name);
//   };

//   const saveEdit = () => {
//     fetch(`http://127.0.0.1:8000/companies/${editId}`, {
//       method: "PUT",
//       headers: {
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ name: editName })
//     })
//       .then(res => {
//         if (!res.ok) throw new Error("Failed to update company");
//         setEditId(null);
//         loadCompanies();
//       })
//       .catch(err => console.error(err));
//   };

//   const askDelete = (id) => {
//     setDeleteId(id);
//     setShowPopup(true);
//   };

//   const confirmDelete = () => {
//     fetch(`http://127.0.0.1:8000/companies/${deleteId}`, {
//       method: "DELETE",
//       headers: {
//         "Authorization": `Bearer ${token}`
//       }
//     })
//       .then(() => {
//         setShowPopup(false);
//         setDeleteId(null);
//         loadCompanies();
//       })
//       .catch(err => console.error("Delete Error:", err));
//   };

//   const cancelDelete = () => {
//     setShowPopup(false);
//     setDeleteId(null);
//   };

//   return (
//     <div>
//       <h2>Company List</h2>

//       <h3>Search Company</h3>
//       <input
//         placeholder="Search company..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />
//       <button onClick={handleSearch}>Search</button>

//       {filtered.length === 0 && (
//         <p style={{ color: "red" }}>No companies found.</p>
//       )}

//       <hr />

//       <h3>Add New Company</h3>
//       <input
//         placeholder="Company name"
//         value={newName}
//         onChange={(e) => setNewName(e.target.value)}
//       />
//       <button onClick={addCompany}>Add</button>

//       <hr />

//       <h3>Company List</h3>
//       <ul>
//         {filtered.map(company => (
//           <li key={company.id}>
//             {editId === company.id ? (
//               <>
//                 <input
//                   value={editName}
//                   onChange={(e) => setEditName(e.target.value)}
//                 />
//                 <button onClick={saveEdit}>Save</button>
//                 <button onClick={() => setEditId(null)}>Cancel</button>
//               </>
//             ) : (
//               <>
//                 {company.name}
//                 <button onClick={() => startEdit(company)}>Edit</button>
//                 <button onClick={() => askDelete(company.id)}>Delete</button>
//               </>
//             )}
//           </li>
//         ))}
//       </ul>

//       {/* {showPopup && (
//         <div
//           style={{
//             position: "fixed",
//             top: "40%",
//             left: "40%",
//             background: "white",
//             padding: "20px",
//             border: "1px solid black"
//           }}
//         >
//           <h4>Are you sure you want to delete this company?</h4>

//           <button onClick={confirmDelete}>Yes</button>
//           <button onClick={cancelDelete}>No</button>
//         </div>
//       )
//       }
//     </div>
//   );
// } */}
//       {showPopup && (
//         <div>
//           <h4>Are you sure you want to delete this company?</h4>
//           <button onClick={confirmDelete}>Yes</button>
//           <button onClick={cancelDelete}>No</button>
//         </div>
//       )}
//     </div>
//   );
// }


import { useEffect, useState } from "react";

export default function Company() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [newName, setNewName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const token = localStorage.getItem("token");

  const loadCompanies = () => {
    fetch("http://127.0.0.1:8000/companies/", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setCompanies(data);
        setFiltered(data);
      });
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFiltered(companies);
      return;
    }

    const result = companies.filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFiltered(result);
  };


  const addCompany = () => {
    if (!newName.trim()) return;

    fetch("http://127.0.0.1:8000/companies/", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: newName })
    })
      .then(() => {
        setNewName("");
        loadCompanies();
      });
  };

  const startEdit = (company) => {
    setEditId(company.id);
    setEditName(company.name);
  }

  const saveEdit = () => {
    fetch(`http://127.0.0.1:8000/companies/${editId}`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: editName })
    })
      .then(() => {
        setEditId(null);
        loadCompanies();
      });
  };

  const askDelete = (id) => {
    setDeleteId(id);
    setShowPopup(true);
  };

  const confirmDelete = () => {
    fetch(`http://127.0.0.1:8000/companies/${deleteId}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(() => {
        setShowPopup(false);
        setDeleteId(null);
        loadCompanies();
      });
  };

  const cancelDelete = () => {
    setShowPopup(false);
    setDeleteId(null);
  };

  return (
    <div>
      <h2>Companies</h2>

      <h3>Search Company</h3>
      <input
        placeholder="Search company..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {filtered.length === 0 && <p>No companies found.</p>}

      <hr />

      <h3>Add New Company</h3>
      <input
        placeholder="Company name"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />
      <button onClick={addCompany}>Add</button>

      <hr />

      <h3>Company List</h3>

      <table >
        <thead>
          <tr>
            <th>S.No</th>
            <th>ID</th>
            <th>Company Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((company, index) => (
            <tr key={company.id}>
              <td>{index + 1}</td>

              <td>{company.id}</td>

              <td>
                {editId === company.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  company.name
                )}
              </td>

              <td>
                {editId === company.id ? (
                  <>
                    <button onClick={saveEdit}>Save</button>
                    <button onClick={() => setEditId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(company)}>Edit</button>
                    <button onClick={() => askDelete(company.id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showPopup && (
        <div>
          <h4>Are you sure you want to delete this company?</h4>
          <button onClick={confirmDelete}>Yes</button>
          <button onClick={cancelDelete}>No</button>
        </div>
      )}
    </div>
  );
}
