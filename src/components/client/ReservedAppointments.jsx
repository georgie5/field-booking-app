import React, { useState } from "react";
import { Calendar, Clock, Phone, User, Trash2, Edit3 } from "lucide-react";

const ReservedAppointments = () => {
  // Simplified mock data for user's reserved appointments
  const [reservedBookings, setReservedBookings] = useState([
    {
      id: "booking-001",
      date: "2025-09-20",
      startTime: "14:00",
      endTime: "16:00",
      clientName: "John Doe",
      phone: "555-0123",
      cost: 30,
      bookedOn: "2025-01-15T10:30:00Z",
    },
    {
      id: "booking-002",
      date: "2025-09-22",
      startTime: "18:00",
      endTime: "19:00",
      clientName: "John Doe",
      phone: "555-0123",
      cost: 30,
      bookedOn: "2025-01-16T14:20:00Z",
    },
  ]);

  // Helper function to format time display
  const formatTimeDisplay = (startTime, endTime) => {
    const formatTime12Hour = (timeString) => {
      const hour = parseInt(timeString.split(":")[0]);
      if (hour === 0) return "12AM";
      if (hour < 12) return `${hour}AM`;
      if (hour === 12) return "12PM";
      return `${hour - 12}PM`;
    };
    return `${formatTime12Hour(startTime)} - ${formatTime12Hour(endTime)}`;
  };

  // Helper function to format date display
  const formatDateDisplay = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
  };

  // Filter upcoming appointments (future dates only)
  const upcomingBookings = reservedBookings.filter((booking) => new Date(booking.date) >= new Date().setHours(0, 0, 0, 0)).sort((a, b) => new Date(a.date) - new Date(b.date));

  // Handle booking cancellation
  const handleCancelBooking = (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      setReservedBookings((prev) => prev.filter((booking) => booking.id !== bookingId));
      // TODO: API call to cancel booking when backend is ready
    }
  };

  return (
    <section className="mb-8">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-greenheading mb-2">Your Upcoming Appointments</h2>
        </div>

        {/* Appointments List */}
        {upcomingBookings.length > 0 ? (
          <div className="space-y-4  ">
            {upcomingBookings.map((booking, index) => (
              <div key={booking.id} className="bg-card/30 relative border border-greenheading rounded-lg p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  {/* Appointment Number Badge */}
                  <div className="absolute -top-3 -left-3 bg-gradient-to-br from-greenheading to-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                    {index + 1}
                  </div>
                  {/* Date & Time */}
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Calendar className="w-5 h-5 text-greenheading" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{formatDateDisplay(booking.date)}</h3>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4 " />
                        <span>{formatTimeDisplay(booking.startTime, booking.endTime)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Cost */}
                  <div className="bg-gradient-to-r from-greenheading/5 to-primary/5 border-2 border-greenheading/30 rounded-2xl p-4 min-w-[160px]">
                    <div className="text-2xl font-bold text-greenheading">${booking.cost}</div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleCancelBooking(booking.id)}
                    className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:text-white bg-red-50 hover:bg-red-600 rounded-lg transition-all duration-200 border border-red-200 hover:border-red-600"
                    title="Cancel booking">
                    <Trash2 className="w-4 h-4" />
                    <span>Cancel Appointment</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <EmptyState />
        )}

        {/* Summary Stats */}
        {upcomingBookings.length > 0 && (
          <div className="mt-8 bg-secondary rounded-lg p-4">
            <div className="text-center">
              <p className="text-muted-foreground text-md">
                You have <span className="font-semibold text-foreground">{upcomingBookings.length}</span> upcoming appointments
              </p>
              <p className="text-muted-foreground text-md">
                Total Cost: <span className="font-semibold text-greenheading">${upcomingBookings.reduce((total, booking) => total + booking.cost, 0)}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// Empty State Component
const EmptyState = () => (
  <div className="text-center py-12">
    <div className="bg-muted/20 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
      <Calendar className="w-8 h-8 text-muted-foreground" />
    </div>
    <h3 className="text-lg font-semibold text-foreground mb-2">No Upcoming Appointments</h3>
    <p className="text-muted-foreground mb-4">You don't have any field reservations scheduled yet.</p>
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
      Book Your First Appointment
    </button>
  </div>
);

export default ReservedAppointments;
