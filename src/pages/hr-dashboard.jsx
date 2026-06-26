import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const HRDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [leaves, setLeaves] = useState([]);

  const getPendingLeaves = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/leave/hr/pending",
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
    getPendingLeaves();
  }, []);

  const handleAction = async (leaveId, action) => {
    try {
      const response = await axios.put(
        `http://localhost:3000/api/leave/hr/${leaveId}`,
        { action },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      getPendingLeaves();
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
      <h2>HR Dashboard</h2>

      <h3>Welcome, {user.name}</h3>

      <button onClick={logout}>Logout</button>

      <hr />

      <h3>Pending Leave Requests</h3>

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

                <td>
                  {new Date(leave.fromDate).toLocaleDateString()}
                </td>

                <td>
                  {new Date(leave.toDate).toLocaleDateString()}
                </td>

                <td>{leave.days}</td>

                <td>{leave.reason}</td>

                <td>{leave.status}</td>

                <td>
                  <button
                    onClick={() =>
                      handleAction(leave._id, "approve")
                    }
                  >
                    Approve
                  </button>
                </td>

                <td>
                  <button
                    onClick={() =>
                      handleAction(leave._id, "reject")
                    }
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="10">No Pending Leave Requests</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HRDashboard;