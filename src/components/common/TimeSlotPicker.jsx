import React from "react";
import { Clock } from "lucide-react";

const TimeSlotPicker = ({ selectedDate, selectedBookings = [], onBookingSelect, bookedSlots = [], className = "" }) => {
  // Helper function to format time in 12-hour format
  const formatTime12Hour = (hour) => {
    if (hour === 0) return "12AM";
    if (hour < 12) return `${hour}AM`;
    if (hour === 12) return "12PM";
    return `${hour - 12}PM`;
  };

  // Generate time slots from 8 AM to 11 PM (last slot is 10-11 PM)
  const timeSlots = [];
  for (let hour = 8; hour < 23; hour++) {
    const startTime = `${hour.toString().padStart(2, "0")}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, "0")}:00`;
    timeSlots.push({
      startTime,
      endTime,
      display: `${formatTime12Hour(hour)}-${formatTime12Hour(hour + 1)}`,
    });
  }

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const handleTimeSlotClick = (timeSlot) => {
    if (!selectedDate) return;

    const dateStr = formatDate(selectedDate);

    // Check if this specific time slot is booked
    const isBooked = bookedSlots.some((booking) => booking.date === dateStr && booking.startTime === timeSlot.startTime && booking.endTime === timeSlot.endTime);

    if (isBooked) {
      alert("This time slot is already booked!");
      return;
    }

    // Create booking object
    const newBooking = {
      date: dateStr,
      startTime: timeSlot.startTime,
      endTime: timeSlot.endTime,
    };

    // Check if this booking is already selected
    const isCurrentlySelected = selectedBookings.some((booking) => booking.date === newBooking.date && booking.startTime === newBooking.startTime && booking.endTime === newBooking.endTime);

    if (isCurrentlySelected) {
      // Remove from selection
      const updatedBookings = selectedBookings.filter((booking) => !(booking.date === newBooking.date && booking.startTime === newBooking.startTime && booking.endTime === newBooking.endTime));
      onBookingSelect(updatedBookings);
    } else {
      // Add to selection
      const updatedBookings = [...selectedBookings, newBooking];
      onBookingSelect(updatedBookings);
    }
  };

  const isTimeSlotSelected = (timeSlot) => {
    if (!selectedDate) return false;
    const dateStr = formatDate(selectedDate);

    return selectedBookings.some((booking) => booking.date === dateStr && booking.startTime === timeSlot.startTime && booking.endTime === timeSlot.endTime);
  };

  const isTimeSlotBooked = (timeSlot) => {
    if (!selectedDate) return false;
    const dateStr = formatDate(selectedDate);

    return bookedSlots.some((booking) => booking.date === dateStr && booking.startTime === timeSlot.startTime && booking.endTime === timeSlot.endTime);
  };

  if (!selectedDate) return null;

  // Filter current date's selected bookings for display
  const currentDateBookings = selectedBookings.filter((booking) => booking.date === formatDate(selectedDate));

  return (
    <div className={`bg-primary/10 border rounded-lg p-6 shadow-sm ${className}`}>
      <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
        <Clock className="w-5 h-5 mr-2 text-greenheading" />
        Available Time Slots
      </h3>

      <div className="text-sm text-muted-foreground mb-4">
        Selected Date:{" "}
        <span className="font-medium text-foreground">
          {selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>

      {currentDateBookings.length > 0 && (
        <div className="mb-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="text-sm text-foreground">
            <span className="font-medium">
              {currentDateBookings.length} slot{currentDateBookings.length > 1 ? "s" : ""} selected for this date
            </span>
            <span className="text-muted-foreground ml-2">Cost: ${currentDateBookings.length * 30}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {timeSlots.map((timeSlot, index) => {
          const isSelected = isTimeSlotSelected(timeSlot);
          const isBooked = isTimeSlotBooked(timeSlot);

          return (
            <button
              key={index}
              onClick={() => handleTimeSlotClick(timeSlot)}
              disabled={isBooked}
              className={`
                p-3 rounded-lg text-sm font-medium transition-all duration-200 min-h-[60px]
                ${
                  isBooked
                    ? "bg-destructive text-destructive-foreground cursor-not-allowed opacity-75"
                    : isSelected
                    ? "bg-primary text-primary-foreground ring-2 ring-primary shadow-md hover:bg-primary/80 transform"
                    : "bg-green-800 hover:bg-green-600 border border-border text-white"
                }
              `}
              aria-label={`${timeSlot.display} ${isBooked ? "booked" : isSelected ? "selected, click to deselect" : "available, click to select"}`}>
              <div className="flex flex-col items-center justify-center h-full">
                <span className="font-semibold">{timeSlot.display}</span>
                <span className="text-xs opacity-75 mt-1">{isBooked ? "Booked" : isSelected ? "Selected" : ""}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-6 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-600 border border-border rounded mr-2"></div>
          <span className="text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-primary rounded mr-2"></div>
          <span className="text-muted-foreground">Selected</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-destructive rounded mr-2"></div>
          <span className="text-muted-foreground">Booked</span>
        </div>
      </div>
    </div>
  );
};

export default TimeSlotPicker;
