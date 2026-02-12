import React, { useRef, useState } from "react";

const Calendar = () => {
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const holidays = {
    "2026-01-01": "New Year",
    "2026-01-26": "Republic Day",
    "2026-08-15": "Independence Day",
    "2026-10-02": "Gandhi Jayanti"
    };

  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const inputRef = useRef(null);
  const [clickedDate, setClickedDate] = useState("");
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const nextMonth = new Date(year, month + 1, 1).toLocaleDateString("default", { month: "long" });
  const prevMonth = new Date(year, month - 1, 1).toLocaleDateString("default", { month: "long" });

  const formatKey = (y, m, d) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  return (
    <div>
      Calendar {clickedDate}
      <input
        type="date"
        onChange={(e) => {
          const selected = new Date(e.target.value);
          setDate(new Date(selected.getFullYear(), selected.getMonth(), 1));
        }}
      />
      <div style={{ display: "flex" }}>
        <button onClick={() => setDate(new Date(year, month - 1, 1))}>
          {prevMonth}
        </button>
        <h3>
          {date.toLocaleString("default", { month: "long" })} {year}
        </h3>
        <button onClick={() => setDate(new Date(year, month + 1, 1))}>
          {nextMonth}
        </button>
      </div>
      <div style={{ display: "flex" }}>
        {weekDays.map((day) => (
          <div key={day} style={{ width: 50, textAlign: "center" }}>
            {day}
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(7, 1fr)` }}>
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`e-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const key = formatKey(year, month, day);
          const holiday = holidays[key];
          const event = events[key];
          return (
            <div
              key={i}
              style={{
                padding: 10,
                border: "1px solid #ccc",
                backgroundColor: holiday ? "#ffe6e6" : event ? "#e6f7ff" : "",
                color: holiday ? "red" : event ? "blue" : "",
                textAlign: "center",
              }}
              title={holiday || event || ""}
              onClick={() => {
                setClickedDate(formatKey(year, month, day));
              }}
            >
              {day}
              {holiday && <div style={{ fontSize: 5 }}>{holiday}</div>}
              {event && <div style={{ fontSize: 5 }}>{event}</div>}
            </div>
          );
        })}
      </div>
      {clickedDate && (
        <>
          <input type="text" ref={inputRef} />
          <button
            onClick={() => {
              setEvents({ ...events, [clickedDate]: inputRef.current.value });
              inputRef.current.value = "";
              setClickedDate("");
            }}
          >
            Save Event
          </button>
        </>
      )}
    </div>
  );
};

export default Calendar;
