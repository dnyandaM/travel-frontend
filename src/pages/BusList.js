import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function BusList({ from, to, date }) {
  const [filteredBuses, setFilteredBuses] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/buses");
        const data = await response.json();

        // Log the fetched data

        const results = data.filter(
          (bus) =>
            bus.from.toLowerCase() === from.toLowerCase() &&
            bus.to.toLowerCase() === to.toLowerCase() &&
            bus.availableDates.includes(date) // Check if the date is available
        );
        setFilteredBuses(results);
      } catch (error) {
        console.error("Error fetching buses:", error);
      }
    };

    fetchBuses();
  }, [from, to, date]); // Fetch buses when from, to, or date changes

  return (
    <div className="container my-4">
      <h2 className="text-center text-danger fw-bold mb-4">Available Buses</h2>
      
      {filteredBuses.length === 0 ? (
        <p className="text-center text-muted fs-5">No buses available for this route on the selected date.</p>
      ) : (
        filteredBuses.map((bus) => {
          const imageUrl = `http://localhost:5000/${bus.image}`; // Construct the image URL

          return (
            <div key={bus._id} className="card mb-4 border-0 shadow-lg rounded-4">
              <div className="row g-0">
                {/* Bus Image */}
                <div className="col-md-3">
                  <img
                    src={imageUrl}
                    className="img-fluid rounded-start w-100 h-100"
                    alt={bus.name}
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Bus Details */}
                <div className="col-md-9">
                  <div className="card-body">
                    {/* Bus Name & Type */}
                    <h5 className="card-title fw-bold text-danger">
                      {bus.name} <span className="fs-6 text-secondary">({bus.type})</span>
                    </h5>

                    {/* Route & Timing */}
                    <p className="card-text mb-2">
                      <i className="bi bi-geo-alt text-danger"></i> <strong>{bus.from}</strong> → <strong>{bus.to}</strong>
                    </p>
                    <p className="card-text">
                      <i className="bi bi-clock text-primary"></i> {bus.startTime} - {bus.endTime} 
                      <span className="text-muted ms-2">({bus.duration})</span>
                    </p>

                    {/* Seats & Price */}
                    <p className="card-text">
                      <i className="bi bi-person-check text-success"></i> <strong>{bus.seatsAvailable}</strong> / {bus.totalSeats} seats available
                    </p>
                    <h5 className="text-dark fw-bold">
                      ₹{bus.price} <span className="fs-6 text-muted">per seat</span>
                    </h5>

                    {/* Bus Features */}
                    <div className="mt-2">
                      {bus.features.liveTracking && <span className="badge bg-success me-2"><i className="bi bi-geo text-light"></i> Live Tracking</span>}
                      {bus.features.wifi && <span className="badge bg-primary me-2"><i className="bi bi-wifi"></i> WiFi</span>}
                      {bus.features.chargingPort && <span className="badge bg-warning text-dark me-2"><i className="bi bi-lightning"></i> Charging Port</span>}
                      {bus.features.screens && <span className="badge bg-info me-2"><i className="bi bi-tv"></i> Screens</span>}
                    </div>

                    {/* Book Now Button */}
                    <div className="mt-3">
                      <button 
                        className="btn btn-danger w-100 fw-bold py-2"
                        onClick={() => navigate(`/book/${bus._id}`)}
                      >
                        <i className="bi bi-ticket-perforated"></i> Book Now
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default BusList;
