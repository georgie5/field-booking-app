import React from "react";

const BookingSummary = ({ selectedBookings = [], onBookNow, onClearSelections }) => {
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

  return (
    <div className="bg-card rounded-lg p-5 md:col-span-1">
      <h1 className="text-2xl font-bold mb-4">Booking Summary</h1>
      <div className="flex-col gap-4 text-left">
        <h3 className="mb-4 text-muted-foreground">Selected Time Slots</h3>

        {/* Dynamic Selected Bookings */}
        {selectedBookings.length > 0 ? (
          <>
            {selectedBookings
              .sort((a, b) => {
                // First sort by date, then by time
                if (a.date !== b.date) {
                  return new Date(a.date) - new Date(b.date);
                }
                return a.startTime.localeCompare(b.startTime);
              })
              .map((booking, index) => (
                <div key={`${booking.date}-${booking.startTime}-${index}`} className="bg-background rounded-lg p-3 mb-2">
                  <h3 className="font-medium">
                    {new Date(booking.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </h3>
                  <p className="text-sm text-muted-foreground">{formatTimeSlotDisplay(booking.startTime, booking.endTime)}</p>
                </div>
              ))}
          </>
        ) : (
          // Empty state when no selections
          <EmptyState />
        )}

        {/* Selected slots info and actions */}
        {selectedBookings.length > 0 ? <BookingActions selectedBookings={selectedBookings} totalCost={totalCost} onBookNow={onBookNow} onClearSelections={onClearSelections} /> : <DisabledActions />}
      </div>
    </div>
  );
};

// Sub-components for better organization
const EmptyState = () => (
  <div className="bg-muted/20 rounded-lg p-4 mb-2 text-center">
    <p className="text-muted-foreground text-sm">Select time slots to see your booking summary</p>
  </div>
);

const BookingActions = ({ selectedBookings, totalCost, onBookNow, onClearSelections }) => (
  <>
    <div className="border-t-3 border-background pt-3 mt-5">
      <div className="flex justify-between mt-2 pt-2">
        <span className="text-muted-foreground">Total Duration:</span>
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

    {/* Action buttons */}
    <div className="space-y-2 mt-6">
      <button onClick={onBookNow} className="w-full bg-primary text-primary-foreground rounded-lg py-3 hover:bg-primary/80 transition-colors font-medium">
        Book Now
      </button>

      <button onClick={onClearSelections} className="w-full bg-muted-foreground/20 text-foreground rounded-lg py-2 hover:bg-muted-foreground/30 transition-colors text-sm">
        Clear All Selections
      </button>
    </div>
  </>
);

const DisabledActions = () => (
  <div className="mt-6 text-center">
    <p className="text-muted-foreground text-sm mb-4">Select time slots to see pricing details</p>
    <button disabled className="w-full bg-muted text-muted-foreground rounded-lg py-3 cursor-not-allowed">
      Select Time Slots First
    </button>
  </div>
);

export default BookingSummary;
