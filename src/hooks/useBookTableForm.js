import { useState } from "react";
import { pushToDataLayer } from "@/lib/gtm";

/**
 * Custom React Hook managing states, input fields logic, validations,
 * and analytics dispatches for the dining table reservation form.
 * 
 * @param {string} source - Indicates the source/page page where the booking form was triggered.
 * @returns {Object} React states and submit handler functions.
 */
export default function useBookTableForm(source) {
  const [selectedDate, setSelectedDate] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [guests, setGuests] = useState("1");
  const [customGuests, setCustomGuests] = useState("");
  const [time, setTime] = useState("11:00am");

  const handleSubmit = (e) => {
    e.preventDefault();
    pushToDataLayer({
      event: "book_table_submit",
      booking_guests: isCustom ? customGuests : guests,
      booking_date: selectedDate,
      booking_time: time,
      booking_source: source,
    });
  };

  return {
    selectedDate,
    setSelectedDate,
    isCustom,
    setIsCustom,
    guests,
    setGuests,
    customGuests,
    setCustomGuests,
    time,
    setTime,
    handleSubmit,
  };
}
