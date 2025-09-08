import React, { useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

const CalendarUi = ({ selectedDate, onDateSelect, disablePastDates = true, className = "" }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Utility functions
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isPastDate = (date) => {
    if (!disablePastDates) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className={`bg-background border  rounded-lg shadow-sm ${className}`}>
      <div className="flex-row space-y-3 md:space-y-0 md:flex items-center justify-between mb-4 p-4 border-b pb-3">
        <h3 className="text-lg justify-center font-bold text-foreground flex items-center">
          <CalendarIcon className="w-4 h-4 mr-2 text-greenheading" />
          Select Date
        </h3>
        <div className="flex items-center justify-center space-x-1">
          <button onClick={() => navigateMonth(-1)} className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors duration-200" aria-label="Previous month">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-semibold min-w-[90px] md:min-w-[120px] text-center">
            {currentMonth.toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </span>
          <button onClick={() => navigateMonth(1)} className="p-2 rounded bg-secondary hover:bg-accent transition-colors duration-200" aria-label="Next month">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="max-w-xs items-center p-2 mx-auto">
        <div className="grid grid-cols-7 gap-1 ">
          {/* Day headers */}
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="p-2 text-center text-xs font-semibold text-muted-foreground">
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {days.map((date, index) => (
            <div key={date ? date.toDateString() : `empty-${index}`} className="aspect-square">
              {date && (
                <button
                  onClick={() => onDateSelect(date)}
                  disabled={isPastDate(date)}
                  className={`
                      w-full h-full rounded-lg text-sm font-medium transition-all duration-200
                      ${isPastDate(date) ? "text-muted-foreground cursor-not-allowed opacity-50" : "hover:bg-accent cursor-pointer text-foreground"}
                      ${selectedDate && formatDate(selectedDate) === formatDate(date) ? "bg-primary text-primary-foreground ring-2 ring-primary shadow-md hover:bg-blue-800" : ""}
                      ${isToday(date) ? "ring-1 ring-greenheading" : ""}
                    `}
                  aria-label={`Select ${date.toLocaleDateString()}`}>
                  {date.getDate()}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarUi;
