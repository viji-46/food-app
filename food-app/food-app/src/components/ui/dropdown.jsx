import { useState, useRef, useEffect } from "react";

export default function Dropdown({
  items = [],
  selected,
  onSelect,
  placeholder = "Select",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const dropRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative w-max ${className}`} ref={dropRef}>
      {/* Button */}
      <button
        className="flex items-center gap-2  px-4 py-2 rounded-md bg-white hover:bg-gray-50 transition"
        onClick={() => setOpen(!open)}
      >
        {/* Selected Icon (optional) */}
        {selected?.icon && (
          <span className="w-5 h-5 flex items-center justify-center">
            {selected.icon}
          </span>
        )}

        <span className="text-gray-700">
          {selected ? selected.label : placeholder}
        </span>

        <span className="ml-1 text-gray-500">▼</span>
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-md border w-full z-20">
          {items.map((item) => (
            <button
              key={item.value}
              className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-left"
              onClick={() => {
                onSelect(item);
                setOpen(false);
              }}
            >
              {/* Item Icon (optional) */}
              {item.icon && (
                <span className="w-5 h-5 flex items-center justify-center">
                  {item.icon}
                </span>
              )}

              <span className="text-gray-700">{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
