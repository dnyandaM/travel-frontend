import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminBookings = () => {
  const navigate = useNavigate();
  const [buses, setBuses] = useState([]); // State to hold buses
  const [selectedBusId, setSelectedBusId] = useState(null); // State to hold selected bus ID
  const [bookings, setBookings] = useState([]); // State to hold bookings
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(''); // Error state
  const [totalSeats, setTotalSeats] = useState(0); // State to hold total seats

  const userId = localStorage.getItem('userId'); // Assuming userId is stored in local storage

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/buses/user/${userId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch buses');
        }
        const data = await response.json();
        setBuses(data); // Set buses data
      } catch (err) {
        setError(err.message || 'Something went wrong while fetching buses');
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };

    fetchBuses();
  }, [userId]); // Fetch buses when userId changes

  const handleBusClick = async (busId) => {
    setSelectedBusId(busId); // Set the selected bus ID
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/bus/${busId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch bookings');
      }
      const data = await response.json();
      setBookings(data); // Set bookings data

      // Fetch bus details to get totalSeats
      const busResponse = await fetch(`http://localhost:5000/api/buses/${busId}`);
      if (!busResponse.ok) {
        throw new Error('Failed to fetch bus details');
      }
      const busData = await busResponse.json();
      setTotalSeats(busData.totalSeats); // Set total seats from bus data
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching bookings');
    }
  };

  // Function to calculate booked and remaining seats
  const calculateSeats = () => {
    const bookedSeats = bookings.flatMap(booking => booking.selectedSeats).length; // Count of booked seats
    const remainingSeats = totalSeats - bookedSeats; // Calculate remaining seats

    return { bookedSeats, remainingSeats };
  };

  const { bookedSeats, remainingSeats } = calculateSeats();

  return (
    <div className="container mt-4">
      <h2 className="text-danger">User Buses</h2>

      {/* Loading and Error Handling */}
      {loading && <p className="text-center">Loading buses...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Buses List */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">Your Buses</h5>
          <ul className="list-group">
            {buses.length === 0 ? (
              <li className="list-group-item text-center">No buses found for this user.</li>
            ) : (
              buses.map((bus) => (
                <li key={bus._id} className="list-group-item d-flex justify-content-between align-items-center">
                  {bus.name} {/* Assuming bus has a name property */}
                  <button className="btn btn-outline-primary" onClick={() => handleBusClick(bus._id)}>
                    View Bookings
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Bookings Table */}
      {selectedBusId && (
        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Bookings for Bus ID: {selectedBusId}</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Passenger Name</th>
                    <th>Bus Route</th>
                    <th>Date</th>
                    <th>Seats</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center">No bookings found for this bus.</td>
                    </tr>
                  ) : (
                    bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>{booking._id}</td>
                        <td>{booking.userId.fullName}</td>
                        <td>{booking.from} → {booking.to}</td>
                        <td>{booking.date}</td>
                        <td>{booking.selectedSeats.join(', ')}</td>
                        <td>
                          <span className={`badge ${booking.status === 'confirmed' ? 'bg-success' : 'bg-warning text-dark'}`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Bar Representation for Booked and Remaining Seats */}
            {bookings.length > 0 && (
              <div className="mt-4">
                <h5>Seat Availability</h5>
                <div className="d-flex align-items-center">
                  <div style={{ width: '100%', backgroundColor: '#e0e0e0', borderRadius: '5px', marginRight: '10px' }}>
                    <div
                      style={{
                        width: `${(bookedSeats / totalSeats) * 100}%`,
                        backgroundColor: 'rgba(255, 99, 132, 0.6)',
                        height: '20px',
                        borderRadius: '5px',
                      }}
                    />
                  </div>
                  <span>{bookedSeats} Booked</span>
                </div>
                <div className="d-flex align-items-center mt-2">
                  <div style={{ width: '100%', backgroundColor: '#e0e0e0', borderRadius: '5px', marginRight: '10px' }}>
                    <div
                      style={{
                        width: `${(remainingSeats / totalSeats) * 100}%`,
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        height: '20px',
                        borderRadius: '5px',
                      }}
                    />
                  </div>
                  <span>{remainingSeats} Remaining</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings; 