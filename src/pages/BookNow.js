import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { jsPDF } from "jspdf";

function BookNow() {
  const { busId } = useParams();
  const navigate = useNavigate();
  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [bookingState, setBookingState] = useState({
    loading: false,
    error: "",
    success: false
  });
  const [ticketState, setTicketState] = useState({
    loading: false,
    error: ""
  });

  useEffect(() => {
    const fetchBusData = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/buses`);
        const data = await response.json();

        const selectedBus = data.find((bus) => bus._id === busId);

        if (selectedBus) {
          setBus(selectedBus);
          setBookedSeats(selectedBus.bookedSeats || []);
        } else {
          setBookingState(prev => ({ ...prev, error: "Bus not found" }));
        }
      } catch (error) {
        console.error("Error loading bus data:", error);
        setBookingState(prev => ({ ...prev, error: "Failed to load bus data" }));
      }
    };

    fetchBusData();
  }, [busId]);

  const handleBooking = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      navigate("/login");
      return; // Ensure to return if user is not authenticated
    }

    if (selectedSeats.length === 0) {
      setBookingState(prev => ({ ...prev, error: "Please select seats first" }));
      return;
    }

    setBookingState({ loading: true, error: "", success: false });

    // Create the booking payload
    const bookingData = {
      userId: userId,
      busId: busId,
      from: bus.from,
      to: bus.to,
      date: new Date().toISOString().split('T')[0],
      time: bus.startTime,
      selectedSeats: selectedSeats,
      pricePerSeat: bus.price
    };

    // Log the data being sent

    try {
      const response = await fetch("http://localhost:5000/api/bookings/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (response.ok) {
        setBookingState({ loading: false, error: "", success: true });
        setBookedSeats([...bookedSeats, ...selectedSeats]);
        setSelectedSeats([]);

        setTimeout(() => {
          navigate("/search"); // Redirect to the search page
        }, 2000);
      } else {
        setBookingState({
          loading: false,
          error: data.message || "Booking failed. Please try again.",
          success: false
        });
      }
    } catch (err) {
      console.error("Booking Error:", err);
      setBookingState({
        loading: false,
        error: "Network error. Please try again",
        success: false
      });
    }
  };



  if (!bus) return <div className="text-center mt-5">Loading...</div>;

  const toggleSeatSelection = (seatNumber) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((seat) => seat !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-danger text-center">{bus.name} - Select Your Seat</h2>
      <p className="text-center text-muted">
        Seats Available: {bus.seatsAvailable} / {bus.totalSeats}
      </p>

      <div className="row mt-4">
        {/* Left Column - Bus Seat Layout */}
        <div className="col-md-8 d-flex flex-column align-items-center">
          <div className="driver-seat mb-3">
            <span className="btn btn-dark px-4 py-2">🚌 Driver</span>
          </div>
          <div className="bus-layout">
            {[...Array(Math.ceil(bus.totalSeats / 4))].map((_, rowIndex) => (
              <div key={rowIndex} className="d-flex justify-content-center align-items-center my-2">
                {[0, 1, "aisle", 2, 3].map((colIndex) => {
                  if (colIndex === "aisle") return <div key={colIndex} style={{ width: "30px" }}></div>;

                  const seatNumber = rowIndex * 4 + colIndex + 1;
                  if (seatNumber > bus.totalSeats) return null;

                  const isBooked = bookedSeats.includes(seatNumber);
                  const isSelected = selectedSeats.includes(seatNumber);

                  return (
                    <button
                      key={seatNumber}
                      className={`btn m-1 px-3 py-2 rounded ${isBooked
                          ? "btn-secondary"
                          : isSelected
                            ? "btn-danger"
                            : "btn-outline-dark"
                        }`}
                      onClick={() => !isBooked && toggleSeatSelection(seatNumber)}
                      disabled={isBooked}
                      style={{ width: "50px", height: "50px" }}
                    >
                      {seatNumber}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Booking Summary */}
        <div className="col-md-4">
          <div className="card p-3 shadow border-danger">
            <h4 className="text-center text-danger">Booking Summary</h4>
            <p><strong>Bus:</strong> {bus.name}</p>
            <p><strong>Type:</strong> {bus.type}</p>
            <p><strong>Route:</strong> <span className="text-primary">{bus.from} → {bus.to}</span></p>
            <p><strong>Time:</strong> {bus.startTime} - {bus.endTime}</p>
            <p><strong>Duration:</strong> {bus.duration}</p>
            <p>
              <strong>Seats Selected:</strong>{" "}
              {selectedSeats.length > 0 ? (
                <span className="badge bg-danger px-2 py-1 fs-6">{selectedSeats.join(", ")}</span>
              ) : (
                <span className="text-danger">None</span>
              )}
            </p>
            <p><strong>Price per Seat:</strong> ₹{bus.price}</p>
            <h5 className="text-primary">Total Price: ₹{selectedSeats.length * bus.price}</h5>

            {/* Bus Features */}
            <h5 className="mt-3 text-danger">Bus Features</h5>
            <div className="mt-2">
              {bus.features?.liveTracking && (
                <span className="badge bg-dark text-light me-2">
                  <i className="bi bi-geo"></i> Live Tracking
                </span>
              )}
              {bus.features?.wifi && (
                <span className="badge bg-primary me-2">
                  <i className="bi bi-wifi"></i> WiFi
                </span>
              )}
              {bus.features?.chargingPort && (
                <span className="badge bg-warning text-dark me-2">
                  <i className="bi bi-lightning"></i> Charging Port
                </span>
              )}
              {bus.features?.screens && (
                <span className="badge bg-info me-2">
                  <i className="bi bi-tv"></i> Screens
                </span>
              )}
              {bus.features?.massageSeats && (
                <span className="badge bg-success me-2">
                  <i className="bi bi-person-check"></i> Massage Seats
                </span>
              )}
            </div>

            {/* Updated Action Buttons */}
            <div className="d-grid gap-2 mt-3">
              <button
                className={`btn ${bookingState.success ? 'btn-success' : 'btn-danger'} position-relative`}
                onClick={handleBooking}
                disabled={bookingState.loading || selectedSeats.length === 0}
              >
                {bookingState.loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Confirming Booking...
                  </>
                ) : bookingState.success ? (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Booking Confirmed!
                  </>
                ) : bookingState.error ? (
                  <>
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {bookingState.error}
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Confirm Booking
                  </>
                )}
              </button>

              <h6 className="text-muted mt-3">
                <i className="bi bi-info-circle me-1"></i>
                <span className="fw-normal">
                  You can download your ticket After confirmation, in your "My Tickets" section.
                </span>
              </h6>
              {/* Error Reset Button - shows only when there's an error */}
              {(bookingState.error || ticketState.error) && (
                <button
                  className="btn btn-link text-danger"
                  onClick={() => {
                    setBookingState(prev => ({ ...prev, error: "" }));
                    setTicketState(prev => ({ ...prev, error: "" }));
                  }}
                >
                  <i className="bi bi-arrow-counterclockwise me-2"></i>
                  Try Again
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookNow;
