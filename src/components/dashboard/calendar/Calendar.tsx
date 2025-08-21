"use client";

import FullAppCalendar from "@/components/ui/full-calendar";
import { EventInput } from "@fullcalendar/core/index.js";
import React, { useState } from "react";
import DisplayEvent from "./modules/DisplayEvent";
import CalendarActions from "./modules/calendar-actions/CalendarActions";

const Calendar = () => {
  const [events, setEvents] = useState<EventInput[]>([]);
  const [selected, setSelected] = useState("");

  console.log(selected, "Sss");

  const handleDateClick = (dateStr: string) => {
    setSelected(String(events.length + 1));
    const title = prompt("Enter a new title for your event");

    if (title) {
      setEvents([
        ...events,
        { title, start: dateStr, end: dateStr, id: String(events.length + 1) },
      ]);
    }
  };

  const handleSelect = (startStr: string, endStr: string) => {
    // fixed issue on select event trigerring while single click
    const startDate = new Date(startStr);
    const endDate = new Date(endStr);

    const diff =
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);

    if (diff <= 1) return;

    // // convert to inclusive end date
    // const endInclusive = new Date(endDate);
    // endInclusive.setDate(endInclusive.getDate() - 1);
    setSelected(String(events.length + 1));

    const title = prompt("Enter event title for selected range");

    if (title) {
      setEvents([
        ...events,
        {
          id: String(events.length + 1),
          title,
          start: startStr,
          end: endStr,
        },
      ]);
    }
  };

  const handleEventDrop = (id: string, startStr: string, endStr: string) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? {
              ...event,
              start: startStr,
              end: endStr ? endStr : startStr,
            }
          : event
      )
    );

    setSelected(id);
  };

  const handleEventResize = (id: string, startStr: string, endStr: string) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? {
              ...event,
              start: startStr,
              end: endStr,
            }
          : event
      )
    );
  };

  return (
    <section className="text-sm flex flex-col gap-8">
      <CalendarActions />

      <section className="flex gap-4">
        <DisplayEvent events={events} />

        <section className="w-full max-h-[70vh] overflow-auto ">
          <FullAppCalendar
            events={events}
            handleDateClick={handleDateClick}
            handleSelect={handleSelect}
            handleEventDrop={handleEventDrop}
            handleEventResize={handleEventResize}
          />
        </section>
      </section>
    </section>
  );
};

export default Calendar;
