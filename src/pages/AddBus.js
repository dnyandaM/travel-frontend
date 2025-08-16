import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddBus = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    name: '',
    type: 'AC Sleeper', // Default value
    startTime: '',
    endTime: '',
    duration: '',
    totalSeats: 40, // Default value
    price: '',
    availableDate: '', // Changed to a single date field
    features: {
      liveTracking: false,
      chargingPort: false,
      wifi: false,
      screens: false,
      massageSeats: false
    }
  });
  const [image, setImage] = useState(null); // State for the image file
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFeatureChange = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: !prev.features[feature]
      }
    }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]); // Set the selected file
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const userId = localStorage.getItem("userId");

    const formDataToSend = new FormData(); // Create a FormData object
    formDataToSend.append('from', formData.from);
    formDataToSend.append('to', formData.to);
    formDataToSend.append('name', formData.name);
    formDataToSend.append('type', formData.type);
    formDataToSend.append('startTime', formData.startTime);
    formDataToSend.append('endTime', formData.endTime);
    formDataToSend.append('duration', formData.duration);
    formDataToSend.append('totalSeats', parseInt(formData.totalSeats));
    formDataToSend.append('price', parseInt(formData.price));
    formDataToSend.append('availableDate', formData.availableDate);
    formDataToSend.append('userId', userId);
    formDataToSend.append('features', JSON.stringify(formData.features)); // Convert features to string
    if (image) {
      formDataToSend.append('image', image); // Append the image file
    }

    try {
      const response = await fetch('http://localhost:5000/api/buses', {
        method: 'POST',
        body: formDataToSend, // Send the FormData object
      });

      if (!response.ok) {
        throw new Error('Failed to add bus');
      }

      const data = await response.json();
      setSuccess('Bus added successfully!');
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 2000);

    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0">
        <div className="card-body p-5">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-danger mb-0">
              <i className="bi bi-bus-front me-2"></i>
              Add New Bus
            </h2>
            <button 
              className="btn btn-outline-danger"
              onClick={() => navigate('/admin/dashboard')}
            >
              <i className="bi bi-arrow-left"></i> Back
            </button>
          </div>

          <hr className="my-4" />

          {/* Alert Messages */}
          {error && (
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-triangle me-2"></i>
              {error}
            </div>
          )}
          {success && (
            <div className="alert alert-success" role="alert">
              <i className="bi bi-check-circle me-2"></i>
              {success}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {/* Basic Information */}
              <div className="col-md-6">
                <label className="form-label">Bus Number</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Bus Type</label>
                <select
                  className="form-select"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="AC Sleeper">AC Sleeper</option>
                  <option value="Non-AC Sleeper">Non-AC Sleeper</option>
                  <option value="AC Seater">AC Seater</option>
                  <option value="Non-AC Seater">Non-AC Seater</option>
                </select>
              </div>

              {/* Route Information */}
              <div className="col-md-6">
                <label className="form-label">From</label>
                <input
                  type="text"
                  className="form-control"
                  name="from"
                  value={formData.from}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">To</label>
                <input
                  type="text"
                  className="form-control"
                  name="to"
                  value={formData.to}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Time Information */}
              <div className="col-md-4">
                <label className="form-label">Start Time</label>
                <input
                  type="text"
                  className="form-control"
                  name="startTime"
                  placeholder="e.g., 10:00 AM"
                  value={formData.startTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">End Time</label>
                <input
                  type="text"
                  className="form-control"
                  name="endTime"
                  placeholder="e.g., 4:00 PM"
                  value={formData.endTime}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Duration</label>
                <input
                  type="text"
                  className="form-control"
                  name="duration"
                  placeholder="e.g., 6h"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Capacity and Price */}
              <div className="col-md-6">
                <label className="form-label">Total Seats</label>
                <input
                  type="number"
                  className="form-control"
                  name="totalSeats"
                  value={formData.totalSeats}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Price per Seat (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Image Upload */}
              <div className="col-12">
                <label className="form-label">Bus Image</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={handleImageChange}
                  required
                />
              </div>

              {/* Available Date */}
              <div className="col-12">
                <label className="form-label">Available Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="availableDate"
                  value={formData.availableDate}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Features */}
              <div className="col-12">
                <label className="form-label">Features</label>
                <div className="d-flex flex-wrap gap-3">
                  {Object.keys(formData.features).map((feature) => (
                    <div key={feature} className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id={feature}
                        checked={formData.features[feature]}
                        onChange={() => handleFeatureChange(feature)}
                      />
                      <label className="form-check-label" htmlFor={feature}>
                        {feature.replace(/([A-Z])/g, ' $1').trim()}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="col-12 mt-4">
                <button 
                  type="submit" 
                  className="btn btn-danger btn-lg w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Adding Bus...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-plus-circle me-2"></i>
                      Add Bus
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBus; 