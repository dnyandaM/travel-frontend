import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();
  
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="text-center">
        <h1 className="text-danger mb-4">
          <i className="bi bi-exclamation-triangle-fill"></i>
        </h1>
        <h2>Unauthorized Access</h2>
        <p className="text-muted">You don't have permission to access this page.</p>
        <button 
          className="btn btn-danger"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Unauthorized; 