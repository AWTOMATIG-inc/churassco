"use client";
import "pikaday/css/pikaday.css";
import { useEffect, useRef } from "react";

/**
 * DatePicker component wrapping the Pikaday calendar utility.
 * Loads Pikaday dynamically on mount to eliminate SSR hydration mismatches.
 * 
 * @component
 * @param {Object} props - React props.
 * @param {string} props.value - Selected date string (format YYYY-MM-DD).
 * @param {Function} props.onChange - Event handler triggered when date is selected.
 * @param {string} [props.className] - CSS style classes configuration.
 */
const DatePicker = ({ value, onChange, className }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    let picker;

    (async () => {
      const Pikaday = (await import("pikaday")).default; // load dynamically
      picker = new Pikaday({
        field: inputRef.current,
        format: "YYYY-MM-DD",
        onSelect: (date) => {
          onChange(date.toISOString().split("T")[0]);
        },
      });
    })();

    return () => {
      if (picker) picker.destroy();
    };
  }, [onChange]);

  return (
    <div className="relative w-full">
      <input
        type="text"
        ref={inputRef}
        defaultValue={value}
        placeholder="Select a date"
        aria-label="Select booking date"
        className={
          className ||
          "border-b border-white/40 px-1 py-2 w-full focus:outline-none placeholder:text-white focus:border-white bg-transparent"
        }
      />
      <svg
        className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        stroke="#bca374"
        fill="none"
        strokeWidth="2"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
};

export default DatePicker;
