import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SearchForm from "./pages/SearchForm";
import BookNow from "./pages/BookNow";
import AdminDashboard from './pages/AdminDashboard';
import PrivateRoute from './components/PrivateRoute';
import Unauthorized from './pages/Unauthorized';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Help from './pages/Help';
import Home from "./pages/Home";
import AddBus from './pages/AddBus';
import ManageBuses from './pages/ManageBuses';
import AdminBookings from './pages/AdminBookings';
import UserTickets from "./pages/UserTickets";
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
           <Route path="/help" element={<Help/>} />
           <Route path="/home" element={<Home/>} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        
        {/* After Login - Default Route */}
        <Route 
          path="/search" 
          element={
            <PrivateRoute allowedRoles={['passenger']}>
              <SearchForm />
            </PrivateRoute>
          } 
        />

        {/* Booking Route */}
        <Route 
          path="/book/:busId" 
          element={
            <PrivateRoute allowedRoles={['passenger']}>
              <BookNow />
            </PrivateRoute>
          } 
        />

        {/* User Tickets Route */}
        <Route 
          path="/my-tickets" 
          element={
            <PrivateRoute allowedRoles={['passenger']}>
              <UserTickets />
            </PrivateRoute>
          } 
        />

        {/* Admin Routes */}
        <Route 
          path="/admin/dashboard" 
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </PrivateRoute>
          } 
        />

        {/* Manage Buses Route */}
        <Route 
          path="/admin/manage-buses" 
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <ManageBuses />
            </PrivateRoute>
          } 
        />

        {/* View Bookings Route */}
        <Route 
          path="/admin/bookings" 
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <AdminBookings />
            </PrivateRoute>
          } 
        />

        {/* Help Route */}
        <Route 
          path="/help" 
          element={
            <PrivateRoute allowedRoles={['passenger', 'admin']}>
              <Help />
            </PrivateRoute>
          } 
        />

        {/* Add Bus Route */}
        <Route 
          path="/admin/add-bus" 
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <AddBus />
            </PrivateRoute>
          } 
        />

        {/* Redirect any unknown routes to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
