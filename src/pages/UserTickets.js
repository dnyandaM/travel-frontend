import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

const UserTickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [bookingIdToCancel, setBookingIdToCancel] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        if (!userId) {
            navigate("/login");
            return;
        }

        const fetchUserTickets = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/bookings/user/${userId}`);
                const data = await response.json();
                if (response.ok) {
                    setTickets(data);
                } else {
                    setError(data.message || "Failed to load tickets");
                }
            } catch (err) {
                console.error("Error fetching tickets:", err);
                setError("Network error. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchUserTickets();
    }, [navigate]);


    const generatePDF = (ticket) => {
        if (!ticket) {
            console.error("Ticket data is missing");
            return;
        }

        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        doc.setFont("helvetica");

        // Border
        doc.setDrawColor(0, 0, 0);
        doc.setLineWidth(0.5);
        doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

        // Header Section
        doc.setFillColor(240, 240, 240);
        doc.rect(11, 11, pageWidth - 22, 60, "F");

        // Logo
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0, 0, 0);
        doc.text("Saptashrungi Tours & Travels", pageWidth / 2, 30, { align: "center" });

        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        doc.text("Bus Ticket", pageWidth / 2, 45, { align: "center" });

        // Ticket Details Section (Single Column)
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);

        let yPos = 80;
        const detailX = 20;

        const addDetail = (label, value) => {
            doc.setFont("helvetica", "bold");
            doc.text(label + ":", detailX, yPos);
            doc.setFont("helvetica", "normal");

            // Handle potential overflow
            const maxWidth = pageWidth - 40; // Adjust as needed
            let lines = doc.splitTextToSize(value, maxWidth);

            // If the text is split into multiple lines, adjust spacing
            if (lines.length > 1) {
                const lineHeight = 5; // Adjust as needed
                doc.text(lines, detailX, yPos);
                yPos += lines.length * lineHeight;
            } else {
                doc.text(value, detailX + 80, yPos);
                yPos += 12;
            }
        };

        addDetail("Bus Number", ticket.busId?.name || "N/A");
        addDetail("From", ticket.from);
        addDetail("To", ticket.to);
        addDetail("Date", ticket.date);
        addDetail("Time", ticket.time);
        addDetail("Seats", ticket.selectedSeats?.join(", ") || "N/A");
        addDetail("Price Per Seat", ticket.pricePerSeat + " Rupees");
        addDetail("Total Amount", ticket.totalAmount + " Rupees");
        addDetail("Ticket ID", ticket._id || "Unknown");

        // Instructions/Footer Section
        yPos = pageHeight - 90;
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text("Please keep this ticket safe.", 20, yPos);
        yPos += 10;
        doc.text("Show this ticket at the time of boarding.", 20, yPos);
        yPos += 10;
        doc.text("Thank you for choosing Saptashrungi Tours & Travels!", 20, yPos);
        yPos += 10;
        doc.text("Contact: +91 99233 16479", 20, yPos);

        // Save PDF
        doc.save(`Ticket_${ticket._id || "Unknown"}.pdf`);
    };



    const handleCancel = (bookingId) => {
        setBookingIdToCancel(bookingId);
        setShowToast(true);
        setToastMessage("Are you sure you want to cancel this booking?");
    };

    const confirmCancel = async () => {
        const userId = localStorage.getItem("userId");
        if (!userId) {
            navigate("/login");
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/api/bookings/cancel/${bookingIdToCancel}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ userId }),
            });

            const data = await response.json();
            if (response.ok) {
                setTickets(tickets.filter(ticket => ticket._id !== bookingIdToCancel));
                setToastMessage("Booking canceled successfully!");
            } else {
                setError(data.message || "Failed to cancel booking");
            }
        } catch (err) {
            console.error("Error cancelling booking:", err);
            setError("Network error. Please try again.");
        } finally {
            setShowToast(false);
            setBookingIdToCancel(null);
        }
    };

    if (loading) return <div className="text-center mt-5">Loading...</div>;
    if (error) return <div className="text-danger text-center mt-5">{error}</div>;

    return (
        <div className="container mt-4">
            <h2 className="text-danger text-center fw-bold">My Tickets</h2>
            <div className="row mt-4">
                {tickets.length === 0 ? (
                    <div className="text-center fs-5">No tickets found.</div>
                ) : (
                    tickets.map(ticket => (
                        <div key={ticket._id} className="col-md-6 col-lg-4 mb-4">
                            <div className="card shadow-sm border border-danger" style={{ borderWidth: "0.5px" }}>                                <div className="card-body">
                                <h3 className="card-title text-danger">{ticket.busId?.name || "N/A"}</h3>
                                <p className="text-muted">
                                    <strong>From:</strong> {ticket.from} <br />
                                    <strong>To:</strong> {ticket.to}
                                </p>
                                <p>
                                    <i className="bi bi-calendar-event"></i> {ticket.date} &nbsp;
                                    <i className="bi bi-clock"></i> {ticket.time}
                                </p>
                                <p>
                                    <strong>Seats:</strong> {ticket.selectedSeats.join(", ")}
                                </p>
                                <p><strong>Price Per Seat:</strong> ₹{ticket.pricePerSeat}</p>
                                <p><strong>Total Amount:</strong> ₹{ticket.totalAmount}</p>
                                <button className="btn btn-outline-primary w-100 mb-2" onClick={() => generatePDF(ticket)}>
                                    Download Ticket
                                </button>
                                <button className="btn btn-outline-danger w-100" onClick={() => handleCancel(ticket._id)}>
                                    Cancel Booking
                                </button>
                            </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {showToast && (
                <div className="position-fixed top-50 start-50 translate-middle p-3" style={{ zIndex: 1050 }}>
                    <div className="toast show shadow-lg bg-white rounded border">
                        <div className="toast-header bg-danger text-white">
                            <strong className="me-auto">Confirmation</strong>
                            <button
                                type="button"
                                className="btn-close btn-close-white"
                                onClick={() => setShowToast(false)}
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="toast-body text-center">
                            {toastMessage}
                            <div className="mt-3 d-flex justify-content-center">
                                <button className="btn btn-danger me-2 px-4" onClick={() => confirmCancel()}>Yes</button>
                                <button className="btn btn-secondary px-4" onClick={() => setShowToast(false)}>No</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserTickets;
