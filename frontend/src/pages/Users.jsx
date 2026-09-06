import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Users() {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  const loadUsers = async () => {
    try {
      const response = await api.get("users/");
      setUsers(response.data);
    } catch (error) {
      console.error("Error loading users:", error);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = (user) => {
    setEditId(user.id);

    setFormData({
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await api.put(`users/${editId}/`, formData);

        alert("User Updated Successfully");
      } else {
        await api.post("users/", formData);

        alert("User Added Successfully");
      }

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "USER",
      });

      setEditId(null);

      loadUsers();
    } catch (error) {
      console.error(error);
      alert("Operation Failed");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`users/${id}/`);

      alert("User Deleted Successfully");

      loadUsers();
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  return (
    <DashboardLayout>
      <h1
        style={{
          color: "white",
          marginBottom: "35px",
          fontSize: "42px",
          fontWeight: "700",
        }}
      >
        User Management
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          padding: "25px",
          borderRadius: "18px",
          marginBottom: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "650px",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.35)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
          }}
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button
          type="submit"
          style={{
            background: "#0ea5e9",
            color: "white",
            border: "none",
            padding: "14px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          {editId ? "Update User" : "Add User"}
        </button>
      </form>

      <table
        style={{
          width: "100%",
          color: "white",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          borderCollapse: "collapse",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.35)",
        }}
      >
        <thead>
          <tr
            style={{
              background: "rgba(255,255,255,0.08)",
              textAlign: "center",
            }}
          >
            <th style={{ padding: "15px" }}>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Role</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr
                key={user.id}
                style={{
                  textAlign: "center",
                  borderTop:
                    "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <td style={{ padding: "15px" }}>
                  {user.name}
                </td>

                <td>{user.email}</td>

                <td>{user.password}</td>

                <td>
                  <span
                    style={{
                      color:
                        user.role === "ADMIN"
                          ? "#f59e0b"
                          : "#22c55e",
                      fontWeight: "bold",
                    }}
                  >
                    {user.role}
                  </span>
                </td>

                <td>
                  {new Date(
                    user.created_at
                  ).toLocaleDateString()}
                </td>

                <td>
                  {currentUser &&
                  currentUser.id === user.id ? (
                    <span
                      style={{
                        color: "#94a3b8",
                        fontStyle: "italic",
                      }}
                    >
                      Current User
                    </span>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "10px",
                      }}
                    >
                      <button
                        onClick={() => handleEdit(user)}
                        style={{
                          background: "#f59e0b",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(user.id)}
                        style={{
                          background: "#ef4444",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                style={{
                  padding: "25px",
                  textAlign: "center",
                }}
              >
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </DashboardLayout>
  );
}

export default Users;