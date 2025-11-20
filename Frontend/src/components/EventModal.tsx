import React, { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  eventData: any; // contains event when editing
}

const EventModal = ({ open, onClose, onSubmit, eventData }: Props) => {
  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [eventId, setEventId] = useState("");

  useEffect(() => {
    if (eventData) {
      setEventId(eventData._id || "");
      setTitle(eventData.title || "");

      // Convert ISO date → datetime-local format
      setStart(eventData.start ? eventData.start.slice(0, 16) : "");
      setEnd(eventData.end ? eventData.end.slice(0, 16) : "");
    } else {
      // Reset fields when creating new
      setEventId("");
      setTitle("");
      setStart("");
      setEnd("");
    }
  }, [eventData]);

  if (!open) return null;

  const handleSubmit = () => {
    if (!title.trim()) return alert("Enter event title");

    onSubmit({
      id: eventId,       // important for editing
      title,
      start,
      end,
    });
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          width: "400px",
          background: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "15px" }}>
          {eventId ? "Edit Event" : "Add Event"}
        </h2>

        <label>Event Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        />

        <label>Start Date</label>
        <input
          type="datetime-local"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        />

        <label>End Date</label>
        <input
          type="datetime-local"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        />

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button
            onClick={handleSubmit}
            style={{ padding: "10px 20px", background: "#4CAF50", color: "white", border: "none" }}
          >
            Save
          </button>

          <button
            onClick={onClose}
            style={{ padding: "10px 20px", background: "#f44336", color: "white", border: "none" }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
