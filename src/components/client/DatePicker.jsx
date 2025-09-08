import React from "react";
import CalendarUi from "../common/Calendar";
import TimeSlotPicker from "../common/TimeSlotPicker";

const DatePicker = ({ selectedDate, onDateSelect, selectedBookings = [], onBookingSelect }) => {
  // Mock booked slots - now properly structured as booking objects
  const bookedSlots = [
    {
      id: "1",
      date: "2025-09-10",
      startTime: "14:00",
      endTime: "15:00",
    },
    {
      id: "2",
      date: "2025-09-10",
      startTime: "15:00",
      endTime: "16:00",
    },
    {
      id: "3",
      date: "2025-09-07",
      startTime: "18:00",
      endTime: "19:00",
    },
    {
      id: "4",
      date: "2025-09-09",
      startTime: "19:00",
      endTime: "20:00",
    },
    {
      id: "5",
      date: "2025-09-08",
      startTime: "20:00",
      endTime: "21:00",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Calendar Section */}
      <div className="bg-card rounded-lg shadow-sm w-full p-3 md:px-8">
        <CalendarUi selectedDate={selectedDate} onDateSelect={onDateSelect} disablePastDates={true} />
      </div>

      {/* Time Slots Section */}
      <TimeSlotPicker selectedDate={selectedDate} selectedBookings={selectedBookings} onBookingSelect={onBookingSelect} bookedSlots={bookedSlots} />
    </div>
  );
};

export default DatePicker;
