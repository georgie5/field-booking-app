import React, { useState } from "react";
import DatePicker from "./DatePicker";

const AppointmentSection = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlots, setSelectedTimeSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]); // This can be fetched from an API later

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    // Clear selected time slots when date changes
    setSelectedTimeSlots([]);
  };

  const handleTimeSlotSelect = (timeSlots) => {
    // For now, allow only single time slot selection
    // Later we can modify this to allow multiple slots
    setSelectedTimeSlots(timeSlots);
  };

  return (
    <section className="mb-8">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        <div className="md:col-span-3">
          <DatePicker selectedDate={selectedDate} onDateSelect={handleDateSelect} selectedTimeSlots={selectedTimeSlots} onTimeSlotSelect={handleTimeSlotSelect} />
        </div>

        {/* Booking Summary - Takes 1 column on desktop */}
        <div className=" bg-card rounded-lg p-5 md:col-span-1">
          <h1 className="text-2xl font-bold mb-4">Booking Summary</h1>
          <div className="flex-col gap-4 text-left">
            <h3 className=" mb-4">Selected Time Slots</h3>
            {/* Selected Time Slots:  */}
            <div className="bg-background rounded-lg p-3 mb-2">
              <h3>Fri, Sep 5</h3>
              <p>8:00pm - 9:00pm</p>
            </div>
            <div className="bg-background rounded-lg p-3 mb-2">
              <h3>Mon, Sep 16</h3>
              <p>6:00pm - 7:00pm</p>
            </div>
            {/* Selected slots info */}
            <div className="border-t-3 border-background pt-3 mt-5">
              <div className="flex justify-between mt-2 pt-2">
                <span className="text-muted-foreground">Duration:</span>
                {/* {total hours} */}
                <span>2 hours</span>
              </div>
              <div className="flex justify-between mt-2 pt-2">
                <span className="text-muted-foreground">Rate:</span>
                {/* {total hours} */}
                <span>$30 / hour</span>
              </div>
            </div>
            {/* Total cost */}
            <div className="flex justify-between mt-6 font-bold text-lg">
              <span>Total Cost:</span>
              {/* {total cost} */}
              <span className="text-greenheading">$60</span>
            </div>
            <button className="w-full bg-primary text-primary-foreground rounded-lg py-3 mt-6 hover:bg-primary/80 transition">Book Now</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
