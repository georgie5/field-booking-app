import React, { useState } from "react";
import CalendarUi from "../common/Calendar";
import TimeSlotPicker from "../common/TimeSlotPicker";

const DatePicker = ({ selectedDate, onDateSelect, selectedTimeSlots = [], onTimeSlotSelect }) => {
  // Mock booked slots - this will be replaced with real data later
  const bookedSlots = {
    "2025-09-05": ["14:00", "15:00"],
    "2025-09-16": ["18:00", "19:00", "20:00"],
    "2025-09-17": ["10:00", "16:00"],
  };

  return (
    <div className="space-y-6 ">
      {/* Calendar Section */}
      <div className="bg-card  rounded-lg shadow-sm w-full p-3 md:px-8">
        <CalendarUi selectedDate={selectedDate} onDateSelect={onDateSelect} disablePastDates={true} />
      </div>

      {/* Time Slots Section */}
      <TimeSlotPicker selectedDate={selectedDate} selectedTimeSlots={selectedTimeSlots} onTimeSlotSelect={onTimeSlotSelect} bookedSlots={bookedSlots} />
    </div>
  );
};

export default DatePicker;
