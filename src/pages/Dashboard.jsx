// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useState } from "react";

// function Dashboard() {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

  
//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     fetch

//     if (!token) {
//       navigate("/");   
//     }
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem("token");  
//     navigate("/");                     
//   };

//   return (
//     <div>
//       <h1>Dashboard</h1>

//       <button onClick={handleLogout}>
//         Logout
//       </button>
//     </div>
//   );
// }

// export default Dashboard;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const userData = {
      id: localStorage.getItem("user_id"),
      email: localStorage.getItem("email"),
      group: localStorage.getItem("user_group"),
    };

    setUser(userData);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <h3>Menu</h3>

      <button onClick={() => navigate("/companies")}>
        Company
      </button>
      <br />

      <button onClick={() => navigate("/tasks")}>
        Task
      </button>
      <br />

      <button onClick={() => navigate("/projects")}>
        Project
      </button>

      <br/>

      <button onClick={() => navigate("/users")}>
        User
      </button>

      <br />

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
