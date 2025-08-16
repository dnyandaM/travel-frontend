import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="container-fluid">
      {/* Admin Navbar */}
      <nav className="navbar navbar-expand-lg bg-danger navbar-dark">
        <div className="container">
          <a className="navbar-brand" href="#">Admin Dashboard</a>
          <div className="ms-auto">
            <span className="text-white me-3">Welcome, {userName}</span>
            <button className="btn btn-light" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right"></i> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="row g-4">
          {/* Add Bus */}
          <div className="col-md-4">
            <div className="card border-danger h-100">
              <div className="card-body text-center">
                <i className="bi bi-bus-front display-4 text-danger"></i>
                <h5 className="mt-3">Add New Bus</h5>
                <p className="text-muted">Add new buses to the fleet</p>
                <button 
                  className="btn btn-danger"
                  onClick={() => navigate("/admin/add-bus")}
                >
                  Add Bus
                </button>
              </div>
            </div>
          </div>

          {/* Manage Buses */}
          <div className="col-md-4">
            <div className="card border-danger h-100">
              <div className="card-body text-center">
                <i className="bi bi-list-check display-4 text-danger"></i>
                <h5 className="mt-3">Manage Buses</h5>
                <p className="text-muted">View and manage all buses</p>
                <button 
                  className="btn btn-danger"
                  onClick={() => navigate("/admin/manage-buses")}
                >
                  Manage Buses
                </button>
              </div>
            </div>
          </div>

          {/* View Bookings */}
          <div className="col-md-4">
            <div className="card border-danger h-100">
              <div className="card-body text-center">
                <i className="bi bi-ticket-detailed display-4 text-danger"></i>
                <h5 className="mt-3">View Bookings</h5>
                <p className="text-muted">Manage all bookings</p>
                <button 
                  className="btn btn-danger"
                  onClick={() => navigate("/admin/bookings")}
                >
                  View Bookings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 