import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const CalendarView = () => {

  return (
    <div className="glass p-6 rounded-3xl w-full max-w-[700px] mt-8">

      <h2 className="text-2xl font-bold mb-4">
        Calendar View 📅
      </h2>

      <Calendar className="rounded-2xl border-none w-full p-4 text-black" />

    </div>
  );
};

export default CalendarView;