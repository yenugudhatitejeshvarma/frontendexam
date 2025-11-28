import { useState } from "react";

export default function Events() {
  const [open, setOpen] = useState(false);
  const [event, setEvent] = useState(null);

  const events = [
    { id: 1, title: "Hackathon", date: "12 Dec", desc: "24 hr coding event" },
    { id: 2, title: "AI Workshop", date: "15 Dec", desc: "Learn AI basics" }
  ];

  return (
    <div>
      <h2>Upcoming Events</h2>

      {events.map(e => (
        <div
          key={e.id}
          onClick={() => { setEvent(e); setOpen(true); }}
          style={{ border: "1px solid #ccc", padding: 10, margin: 5, cursor: "pointer" }}
        >
          {e.title} - {e.date}
        </div>
      ))}

      {/* Modal */}
      {open && event && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center"
        }}>
          <div style={{ background: "#fff", padding: 20, borderRadius: 8 }}>
            <h3>{event.title}</h3>
            <p>Date: {event.date}</p>
            <p>{event.desc}</p>

            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
