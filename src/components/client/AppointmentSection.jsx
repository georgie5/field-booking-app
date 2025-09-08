import React, { useState } from "react";
import DatePicker from "./DatePicker";

const AppointmentSection = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedBookings, setSelectedBookings] = useState([]); // Changed from selectedTimeSlots
  const [bookedSlots, setBookedSlots] = useState([]); // This can be fetched from an API later

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    // Clear selected bookings when date changes
    setSelectedBookings([]);
  };

  const handleBookingSelect = (bookings) => {
    // bookings is now an array of booking objects
    setSelectedBookings(bookings);
  };

  // Helper function to format time slots for display
  const formatTimeSlotDisplay = (startTime, endTime) => {
    const formatTime12Hour = (timeString) => {
      const hour = parseInt(timeString.split(":")[0]);
      if (hour === 0) return "12AM";
      if (hour < 12) return `${hour}AM`;
      if (hour === 12) return "12PM";
      return `${hour - 12}PM`;
    };
    return `${formatTime12Hour(startTime)} - ${formatTime12Hour(endTime)}`;
  };

  const totalCost = selectedBookings.length * 30;

  const handleBookNow = () => {
    if (selectedBookings.length > 0) {
      console.log("Booking:", {
        bookings: selectedBookings,
        totalCost: totalCost,
      });
      alert(`Booking initiated!\nTotal slots: ${selectedBookings.length}\nTotal: $${totalCost}`);
    }
  };

  return (
    <section className="mb-8">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        <div className="md:col-span-3">
          <DatePicker selectedDate={selectedDate} onDateSelect={handleDateSelect} selectedBookings={selectedBookings} onBookingSelect={handleBookingSelect} />
        </div>

        {/* Booking Summary - Takes 1 column on desktop */}
        <div className="bg-card rounded-lg p-5 md:col-span-1">
          <h1 className="text-2xl font-bold mb-4">Booking Summary</h1>
          <div className="flex-col gap-4 text-left">
            <h3 className="mb-4 text-muted-foreground">Selected Time Slots</h3>

            {/* Dynamic Selected Bookings */}
            {selectedBookings.length > 0 ? (
              <>
                {selectedBookings.map((booking, index) => (
                  <div key={index} className="bg-background rounded-lg p-3 mb-2">
                    <h3>
                      {new Date(booking.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </h3>
                    <p>{formatTimeSlotDisplay(booking.startTime, booking.endTime)}</p>
                  </div>
                ))}
              </>
            ) : (
              // Empty state when no selections
              <div className="bg-muted/20 rounded-lg p-4 mb-2 text-center">
                <p className="text-muted-foreground text-sm">{!selectedDate ? "Select a date to get started" : "Choose time slots to see your booking"}</p>
              </div>
            )}

            {/* Selected slots info */}
            {selectedBookings.length > 0 && (
              <>
                <div className="border-t-3 border-background pt-3 mt-5">
                  <div className="flex justify-between mt-2 pt-2">
                    <span className="text-muted-foreground">Duration:</span>
                    <span>
                      {selectedBookings.length} hour{selectedBookings.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex justify-between mt-2 pt-2">
                    <span className="text-muted-foreground">Rate:</span>
                    <span>$30 / hour</span>
                  </div>
                </div>

                {/* Total cost */}
                <div className="flex justify-between mt-6 font-bold text-lg">
                  <span>Total Cost:</span>
                  <span className="text-greenheading">${totalCost}</span>
                </div>

                <button onClick={handleBookNow} className="w-full bg-primary text-primary-foreground rounded-lg py-3 mt-6 hover:bg-primary/80 transition">
                  Book Now
                </button>
              </>
            )}

            {/* Show message when no slots selected */}
            {selectedBookings.length === 0 && (
              <div className="mt-6 text-center">
                <p className="text-muted-foreground text-sm mb-4">Select time slots to see pricing details</p>
                <button disabled className="w-full bg-muted text-muted-foreground rounded-lg py-3 cursor-not-allowed">
                  Select Time Slots First
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
