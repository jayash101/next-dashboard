"use client";

import React from "react";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import { EventInput } from "@fullcalendar/core/index.js";

const FullAppCalendar = ({
  events,
  handleDateClick,
  handleSelect,
  handleEventDrop,
  handleEventResize,
}: {
  events: EventInput[];
  handleDateClick: (dateStr: string) => void;
  handleSelect: (startStr: string, endStr: string) => void;
  handleEventDrop: (id: string, start: string, end: string) => void;
  handleEventResize: (id: string, start: string, end: string) => void;
}) => {
  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
      initialView="dayGridMonth"
      headerToolbar={{
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
      }}
      events={events}
      editable={true}
      selectable={true}
      selectMirror={true}
      droppable={true}
      themeSystem="standard"
      dateClick={(info) => {
        handleDateClick(info.dateStr);
      }}
      select={(info) => {
        handleSelect(info.startStr, info.endStr);
      }}
      eventResize={(info) => {
        handleEventResize(
          info.event.id,
          info.event.startStr,
          info.event.endStr
        );
      }}
      eventDrop={(info) => {
        handleEventDrop(info.event.id, info.event.startStr, info.event.endStr);
      }}
      dayHeaderClassNames={() => [
        "bg-purple-600 dark:bg-slate-700 text-white font-bold",
      ]}
      dayCellClassNames={() => [
        "even:bg-purple-300/30 dark:even:bg-gray-600/50 dark:odd:bg-slate-700/50",
      ]}
    />
  );
};

export default FullAppCalendar;
