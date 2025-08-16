import React, { useState, useEffect } from 'react';

const ManageBuses = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const userId = localStorage.getItem("userId"); 

    const fetchBuses = async () => {
      if (!userId) {
        setError('User ID not found in local storage.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`http://localhost:5000/api/buses/user/${userId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch buses');
        }
        const data = await response.json();
        setBuses(data); 
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, []); // Fetch buses when the component mounts

  const handleDelete = async (busId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this bus?");
    if (!confirmDelete) return; // Exit if the user cancels

    try {
      const response = await fetch(`http://localhost:5000/api/buses/${busId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete bus');
      }

      // Remove the deleted bus from the state
      setBuses(buses.filter(bus => bus._id !== busId));
      alert("Bus deleted successfully!"); // Show success message
    } catch (err) {
      setError(err.message || 'Something went wrong while deleting the bus');
    }
  };

  return (
    <div className="container py-5">
      <h2>Manage Buses</h2>
      {loading && <p>Loading buses...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {buses.length === 0 ? (
        <p>No buses found for this user.</p>
      ) : (
        <div className="row">
          {buses.map(bus => {
            // Construct the image URL
            const imageUrl = `http://localhost:5000/${bus.image.replace(/\\/g, '/')}`; // Replace backslashes with forward slashes

            return (
              <div key={bus._id} className="col-md-4 mb-4">
                <div className="card shadow-sm">
                  <img src={imageUrl} className="card-img-top" alt={bus.name} />
                  <div className="card-body">
                    <h5 className="card-title">{bus.name}</h5>
                    <p><strong>From:</strong> {bus.from} <strong>To:</strong> {bus.to}</p>
                    <p><strong>Available Date:</strong> {bus.availableDates[0]}</p>
                    <p><strong>Start Time:</strong> {bus.startTime}</p>
                    <p><strong>End Time:</strong> {bus.endTime}</p>
                    <p><strong>Duration:</strong> {bus.duration}</p>
                    <p><strong>Price per Seat:</strong> ₹{bus.price}</p>
                    <p><strong>Total Seats:</strong> {bus.totalSeats}</p>
                    <p><strong>Available Seats:</strong> {bus.seatsAvailable}</p>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(bus._id)} // Call delete handler
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ManageBuses; 