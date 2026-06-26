import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmployeeDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    fromDate: "",
    toDate: "",
    reason: "",
  });

  const [leaves, setLeaves] = useState([]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const applyLeave = async (e) => {
    e.preventDefault();

    const from = new Date(formData.fromDate);
    const to = new Date(formData.toDate);

    const days =
      Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/leave/apply",
        {
          ...formData,
          days,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);

      setFormData({
        fromDate: "",
        toDate: "",
        reason: "",
      });

      getMyLeaves();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

    const getMyLeaves = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/leave/my-leaves",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLeaves(response.data.data);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  useEffect(() => {
    getMyLeaves();
  }, []);

    return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Dashboard</h2>

      <h3>Welcome, {user.name}</h3>

      <button onClick={logout}>Logout</button>

      <hr />

      <h3>Apply Leave</h3>

      <form onSubmit={applyLeave}>
        <div>
          <label>From Date</label>
          <br />
          <input
            type="date"
            name="fromDate"
            value={formData.fromDate}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>To Date</label>
          <br />
          <input
            type="date"
            name="toDate"
            value={formData.toDate}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <div>
          <label>Reason</label>
          <br />
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            required
          />
        </div>

        <br />

        <button type="submit">Apply Leave</button>
      </form>

      <hr />

      <h3>My Leaves</h3>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>From Date</th>
            <th>To Date</th>
            <th>Days</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {leaves.length > 0 ? (
            leaves.map((leave) => (
              <tr key={leave._id}>
                <td>{new Date(leave.fromDate).toLocaleDateString()}</td>
                <td>{new Date(leave.toDate).toLocaleDateString()}</td>
                <td>{leave.days}</td>
                <td>{leave.reason}</td>
                <td>{leave.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No leave requests found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeDashboard;