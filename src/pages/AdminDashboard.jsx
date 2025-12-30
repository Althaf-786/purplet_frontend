import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Load users for current page
  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/admin/users?page=${page}`);
      setUsers(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [page]);

  // Activate / Deactivate user
  const toggleStatus = async (id, status) => {
  const confirm = window.confirm(
    `Are you sure you want to ${status === "active" ? "deactivate" : "activate"} this user?`
  );
  if (!confirm) return;

  if (status === "active") {
    await api.put(`/admin/users/${id}/deactivate`);
  } else {
    await api.put(`/admin/users/${id}/activate`);
  }

  loadUsers();
};


  return (
    <div>
      <h2>Admin Dashboard</h2>

      {loading && <p>Loading users...</p>}

      {!loading && (
        <>
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Email</th>
                <th>Full Name</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 && (
                <tr>
                  <td colSpan="5">No users found</td>
                </tr>
              )}

              {users.map(user => (
                <tr key={user._id}>
                  <td>{user.email}</td>
                  <td>{user.fullName}</td>
                  <td>{user.role}</td>
                  <td>{user.status}</td>
                  <td>
                    <button
                      onClick={() =>
                        toggleStatus(user._id, user.status)
                      }
                    >
                      {user.status === "active"
                        ? "Deactivate"
                        : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div style={{ marginTop: "20px" }}>
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
            >
              Previous
            </button>

            <span style={{ margin: "0 10px" }}>
              Page {page}
            </span>

            <button
              disabled={users.length < 10}
              onClick={() => setPage(p => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

