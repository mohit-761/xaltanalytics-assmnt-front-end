import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [leaves, setLeaves] = useState([]);

  const getApprovedLeaves = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/admin/approved",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLeaves(response.data.data);
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    getApprovedLeaves();
  }, []);

  const handleAction = async (leaveId, action) => {
    try {
      const response = await axios.put(
        `http://localhost:3000/api/admin/${leaveId}`,
        { action },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      getApprovedLeaves();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <h3>Welcome, {user.name}</h3>

      <button onClick={logout}>Logout</button>

      <hr />

      <h3>HR Approved Leave Requests</h3>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Email</th>
            <th>Leave Balance</th>
            <th>From</th>
            <th>To</th>
            <th>Days</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Approve</th>
            <th>Reject</th>
          </tr>
        </thead>

        <tbody>
          {leaves.length > 0 ? (
            leaves.map((leave) => (
              <tr key={leave._id}>
                <td>{leave.employee.name}</td>

                <td>{leave.employee.email}</td>

                <td>{leave.employee.leaveBalance}</td>

                <td>{new Date(leave.fromDate).toLocaleDateString()}</td>

                <td>{new Date(leave.toDate).toLocaleDateString()}</td>

                <td>{leave.days}</td>

                <td>{leave.reason}</td>

                <td>{leave.status}</td>

                <td>
                  <button
                    onClick={() => handleAction(leave._id, "approve")}
                  >
                    Final Approve
                  </button>
                </td>

                <td>
                  <button
                    onClick={() => handleAction(leave._id, "reject")}
                  >
                    Final Reject
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="10">No HR Approved Leaves Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;