import React, { useState } from "react";
import DatePicker from "./DatePicker";
import BookingSummary from "./BookingSummary";

const AppointmentSection = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedBookings, setSelectedBookings] = useState([]);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    // Don't clear selections - allow multi-date booking
  };

  const handleBookingSelect = (bookings) => {
    setSelectedBookings(bookings);
  };

  const handleBookNow = () => {
    if (selectedBookings.length > 0) {
      console.log("Booking:", {
        bookings: selectedBookings,
        totalCost: selectedBookings.length * 30,
      });
      alert(`Booking initiated!\nTotal slots: ${selectedBookings.length}\nTotal: $${selectedBookings.length * 30}`);

      // Reset selections after successful booking
      setSelectedBookings([]);
      setSelectedDate(null);
    }
  };

  const handleClearSelections = () => {
    setSelectedBookings([]);
  };

  return (
    <section className="mb-40">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        <div className="md:col-span-3">
          <DatePicker selectedDate={selectedDate} onDateSelect={handleDateSelect} selectedBookings={selectedBookings} onBookingSelect={handleBookingSelect} />
        </div>

        {/* Booking Summary - Now a separate component */}
        <BookingSummary selectedBookings={selectedBookings} onBookNow={handleBookNow} onClearSelections={handleClearSelections} />
      </div>
    </section>
  );
};

export default AppointmentSection;
