import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import BusList from "./BusList"; 
import { useNavigate } from "react-router-dom";


function SearchForm() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [searchClicked, setSearchClicked] = useState(false);
  const [locations, setLocations] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/buses")
      .then((response) => response.json())
      .then((data) => {
        const uniqueLocations = [...new Set([
          ...data.map(bus => bus.from),
          ...data.map(bus => bus.to)
        ])].sort();
        setLocations(uniqueLocations);
      })
      .catch((error) => console.error("Error loading locations:", error));
  }, []);

  const handleSearch = () => {
    if (!from || !to || !date) {
      setToastMessage("Please fill in all fields before searching");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }
    setSearchClicked(true);
    setTimeout(() => {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth'
      });
    }, 100);
  };

  return (
    <div className="container-fluid p-0">
      {showToast && (
        <div className="position-fixed top-0 start-50 translate-middle-x p-3" style={{ zIndex: 1000 }}>
          <div className="toast show" role="alert" aria-live="assertive" aria-atomic="true">
            <div className="toast-header bg-danger text-white">
              <i className="bi bi-exclamation-circle me-2"></i>
              <strong className="me-auto">Alert</strong>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                onClick={() => setShowToast(false)}
                aria-label="Close"
              ></button>
            </div>
            <div className="toast-body">
              {toastMessage}
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <nav className="navbar navbar-expand-lg bg-danger text-white px-4 shadow-sm">
  <div className="container-fluid">
    {/* Logo + App Name */}
    <a className="navbar-brand d-flex align-items-center text-white fw-bold" href="#">
      <img
        src="icon.webp"
        alt="Logo"
        className="me-2 rounded-circle img-fluid"
        style={{ width: "40px", height: "40px" }}
      />
      Saptashrungi Tours & Travels
    </a>

    {/* Help Button (Before Account) */}
    <div className="dropdown ms-auto me-3">
      <button
        className="btn btn-light  d-flex align-items-center px-3 py-2 rounded-pill shadow-sm"
        type="button"
        onClick={() => navigate('/help')}
      >
        <i className="bi bi-question-circle me-2 fs-5"></i> 
        <span className="fw-semibold">Help</span>
      </button>
    </div>

    {/* Account Dropdown - Updated with new options */}
    <div className="dropdown">
      <button
        className="btn btn-light dropdown-toggle d-flex align-items-center px-3 py-2 rounded-pill shadow-sm"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <i className="bi bi-person-circle me-2 fs-5"></i>
        <span className="fw-semibold">
          {localStorage.getItem("userEmail")?.split("@")[0] || "Account"}
        </span>
      </button>
      <ul className="dropdown-menu dropdown-menu-end shadow-lg rounded-4 overflow-hidden">
        <li>
          <button 
            className="dropdown-item py-2 fw-semibold d-flex align-items-center"
            onClick={() => navigate("/my-tickets")}
          >
            <i className="bi bi-receipt me-2 text-success fs-5"></i> Show My Ticket
          </button>
        </li>
        <li><hr className="dropdown-divider" /></li>
        <li>
          <button 
            className="dropdown-item py-2 fw-semibold d-flex align-items-center text-danger"
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right me-2 fs-5"></i> Logout
          </button>
        </li>
      </ul>
    </div>

  </div>
</nav>



      {/* SEARCH FORM */}
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-5 shadow-lg w-75">
          <h3 className="text-center mb-4">Search Buses</h3>
          <div className="row g-4">
          <div className="col-md-4">
  <label className="form-label">From</label>
  <div className="input-group">
    <span className="input-group-text bg-light">
      <i className="bi bi-geo-alt"></i>
    </span>
    <input
      type="text"
      className="form-control form-control-lg"
      placeholder="Enter source city"
      value={from}
      onChange={(e) => setFrom(e.target.value)}
      list="city-options"
    />
    <datalist id="city-options">
      {locations.map((location) => (
        <option key={location} value={location} />
      ))}
    </datalist>
  </div>
</div>

<div className="col-md-4">
  <label className="form-label">To</label>
  <div className="input-group">
    <span className="input-group-text bg-light">
      <i className="bi bi-geo-alt"></i>
    </span>
    <input
      type="text"
      className="form-control form-control-lg"
      placeholder="Enter destination city"
      value={to}
      onChange={(e) => setTo(e.target.value)}
      list="city-options"
    />
  </div>
</div>


            {/* DATE */}
<div className="col-md-4">
  <label className="form-label">Date</label>
  <div className="input-group">
    <span className="input-group-text bg-light">
      <i className="bi bi-calendar"></i>
    </span>
    <input
      type="date"
      className="form-control form-control-lg"
      value={date}
      min={new Date().toISOString().split("T")[0]}
      onChange={(e) => setDate(e.target.value)}
    />
  </div>
</div>
</div>


          {/* SEARCH BUTTON */}
          <div className="text-center mt-4">
            <button className="btn btn-danger btn-lg w-100" onClick={handleSearch}>
              <i className="bi bi-search"></i> Search Buses
            </button>
          </div>
        </div>
      </div>
            {/* SHOW BUSES AFTER SEARCH */}
            {searchClicked && <BusList from={from} to={to} date={date} />}
    </div>
  );
}


export default SearchForm;
