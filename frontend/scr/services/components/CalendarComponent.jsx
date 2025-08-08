import React, { useRef, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

/*
  NOTE:
  - For simplicity events here are just placeholders.
  - In production fetch bookings per field & date and render busy slots.
  - onBook should receive a payload with: fieldId, date, startTime, endTime, durationHours, totalAmount, paymentMethod
*/

export default function CalendarComponent({ fieldId, onBook }) {
  const calendarRef = useRef(null);

  const handleDateClick = (arg) => {
    const date = arg.dateStr;
    const startTime = prompt('Enter start time (HH:MM) e.g. 18:00');
    const duration = Number(prompt('Duration hours (max 3)', '1'));
    if (!startTime || !duration) return;
    const [hour, minute] = startTime.split(':');
    const s = `${hour}:${minute || '00'}`;
    const endHour = Number(hour) + duration;
    const end = `${endHour.toString().padStart(2,'0')}:${minute || '00'}`;
    const totalAmount = duration * 2500; // example price — should be fetched
    const payload = {
      fieldId,
      date,
      startTime: s,
      endTime: end,
      durationHours: duration,
      totalAmount,
      paymentMethod: 'Telebirr'
    };
    onBook(payload);
  };

  return (
    <div>
      <FullCalendar
        plugins={[ dayGridPlugin, timeGridPlugin, interactionPlugin ]}
        initialView="dayGridMonth"
        headerToolbar={{ left:'prev,next today', center:'title', right:'dayGridMonth,timeGridWeek' }}
        dateClick={handleDateClick}
        height="auto"
      />
      <p className="small" style={{marginTop:8}}>Click a date to create a booking (demo: will prompt for time)</p>
    </div>
  );
}
