"use client";

import { Button } from "@/components/ui/button";
import FullAppCalendar from "@/components/ui/full-calendar";
import { EventInput } from "@fullcalendar/core/index.js";
import { Dot, Plus } from "lucide-react";
import React, { useState } from "react";

const Calendar = () => {
  const [events, setEvents] = useState<EventInput[]>([]);

  const handleDateClick = (dateStr: string) => {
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
      <Button className="flex gap-2 items-center w-fit" variant="secondary">
        <Plus className="w-4 h-4" />
        Add Event
      </Button>

      <section className="flex gap-4">
        <section className="h-full bg-purple-600 dark:bg-slate-700 min-h-[60vh] w-60 p-4 px-6 flex flex-col gap-4">
          <h1 className="text-xl uppercase text-white font-medium mt-8">
            Events
          </h1>

          {events && events.length > 0 ? (
            events.map((event) => (
              <div
                key={event.id}
                className="p-4 rounded bg-sky-600 flex flex-col gap-1 text-white"
              >
                <h3 className="flex items-center font-semibold text-sky-200">
                  <Dot className="w-6 h-6" />
                  {event.title}
                </h3>

                <span className="ml-2 text-xs">
                  {event.start === event.end
                    ? (event.start as string)
                    : `${event.start} - ${(() => {
                        const d = new Date(event.end as string);
                        d.setDate(d.getDate() - 1); // ✅ make inclusive
                        return d.toISOString().split("T")[0];
                      })()}`}
                </span>
              </div>
            ))
          ) : (
            <p className="text-white">No events to display</p>
          )}
        </section>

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
