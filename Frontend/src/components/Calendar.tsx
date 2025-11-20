import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

import { getEvents, createEvent, deleteEvent, updateEvent } from "../api/events";
import EventModal from "./EventModal";

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
}

const Calendar = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null); // used for editing
  const [mode, setMode] = useState<"add" | "edit">("add");

  // Load events from backend
  const loadEvents = async () => {
    try {
      const res = await getEvents();
      setEvents(
        res.data.map((ev: any) => ({
          id: ev._id,
          title: ev.title,
          start: ev.start,
          end: ev.end,
        }))
      );
    } catch (err) {
      console.error("Error loading events:", err);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // Convert date to input-friendly format
  const toInputFormat = (date: Date) => {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  };

  // When user clicks a date → open ADD modal
  const handleDateClick = (info: any) => {
    const clickedDate = new Date(info.date);

    if (info.dayEl.classList.contains("fc-day-other")) {
      info.view.calendar.gotoDate(clickedDate);
    }

    setMode("add");
    setSelectedEvent({
      title: "",
      start: toInputFormat(clickedDate),
      end: toInputFormat(clickedDate),
    });
    setModalOpen(true);
  };

  // When user clicks an event → open EDIT modal
  const handleEventClick = (info: any) => {
    const event = info.event;

    setMode("edit");
    setSelectedEvent({
      id: event.id,
      title: event.title,
      start: toInputFormat(new Date(event.start)),
      end: toInputFormat(new Date(event.end || event.start)),
    });

    setModalOpen(true);
  };

  // Save (add or update)
  const handleSubmit = async (data: any) => {
    if (mode === "add") {
      await createEvent(data);
    } else {
      await updateEvent(selectedEvent.id, data);
    }

    loadEvents();
    setModalOpen(false);
  };

  return (
    <>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        selectable={true}
        events={events}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        height="90vh"
        eventTimeFormat={{
          hour: "numeric",
          minute: "2-digit",
          meridiem: "short",
        }}
      />

      <EventModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        eventData={selectedEvent}
        mode={mode}
      />
    </>
  );
};

export default Calendar;
