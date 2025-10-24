import React, { useState, useEffect } from "react";
import flower from "../images/flower.png";

function CalendarDay({ day, isWeddingDay, isHoliday }) {
  const dayOfWeekClass = day % 7 === 1 ? "red" : day % 7 === 0 ? "blue" : "";
  const holidayClass = isHoliday ? "red" : "";
  const specialDayClass = isWeddingDay ? "heart red" : "";

  return (
    <div
      className={`calendar__day ${dayOfWeekClass} ${specialDayClass} ${holidayClass}`}
    >
      {day}
    </div>
  );
}

function Calendar() {
  const daysInMonth = 30; // November 2025 has 30 days
  const firstDayOfWeek = 6; // November 1, 2025 is Saturday (0 for Sunday, 1 for Monday, ..., 6 for Saturday)
  const emptyDays = Array.from({ length: firstDayOfWeek }, () => null);
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  // Initialize object to store remaining time state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTimer = () => {
      const currentDate = new Date();
      const targetDate = new Date("2025-11-10T17:30:00+0900");
      const timeDiff = targetDate - currentDate;

      if (timeDiff > 0) {
        // Calculate remaining time
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // If the event has passed, set all values to 0
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    // Call updateTimer every second to update remaining time
    const timer = setInterval(updateTimer, 1000);

    // Clean up timer when component unmounts
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bc-pastel container calendar">
      <img src={flower} className="flower" alt="flower" />
      <h3>Monday, November 10 2025 17:30 PM</h3>
      <div className="calendar__line"></div>
      <div className="calendar__body">
        <div className="calendar__weekdays">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="calendar__days">
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`}></div>
          ))}
          {days.map((day) => (
            <CalendarDay key={day} day={day} isWeddingDay={day === 10} />
          ))}
        </div>
      </div>
      <div className="calendar__remain">
        <span>{timeLeft.days} days</span>
        <span>{timeLeft.hours} hours</span>
        <span>{timeLeft.minutes} minutes</span>
        <span>{timeLeft.seconds} seconds</span>
      </div>
      <div>
        Days until the wedding of Tép♥Cùn{" "}
        <span className="calendar__remain-day">{timeLeft.days} days</span>{" "}
      </div>
    </div>
  );
}

export default Calendar;
