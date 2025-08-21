import { EventInput } from "@fullcalendar/core/index.js";
import { Dot } from "lucide-react";
import React from "react";

const DisplayEvent = ({ events }: { events: EventInput[] }) => {
  return (
    <section className="h-full bg-purple-600 dark:bg-slate-700 min-h-[60vh] w-60 p-4 px-6 flex flex-col gap-4">
      <h1 className="text-xl uppercase text-white font-medium mt-8">Events</h1>

      {events && events.length > 0 ? (
        events.map((event) => (
          <div
            key={event.id}
            className="p-4 rounded dark:bg-sky-600 bg-violet-400 flex flex-col gap-1 text-white"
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
  );
};

export default DisplayEvent;
