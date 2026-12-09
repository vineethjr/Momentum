import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { parseLocalDate } from "../../utils/taskParser";

const locales = { "en-US": enUS };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

function CalendarView({ tasks }) {
  const events = tasks
    .filter((task) => task.due_date)
    .map((task) => {
      const localDate = parseLocalDate(task.due_date);
      return {
        id: task.id,
        title: `${task.completed ? "[Done] " : ""}${task.title}`,
        start: localDate,
        end: localDate,
        allDay: true,
        resource: task,
      };
    });

  const eventPropGetter = (event) => {
    const task = event.resource;
    let backgroundColor = "#2563eb";
    if (task.completed) backgroundColor = "#16a34a";
    else if (task.priority === "High") backgroundColor = "#dc2626";
    else if (task.priority === "Medium") backgroundColor = "#d97706";

    return {
      style: {
        backgroundColor,
        borderRadius: "6px",
        border: "none",
        color: "#ffffff",
        fontSize: "12px",
        padding: "2px 6px",
      },
    };
  };

  return (
    <div className="momentum-calendar rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        eventPropGetter={eventPropGetter}
        style={{ height: 600 }}
      />
    </div>
  );
}

export default CalendarView;
