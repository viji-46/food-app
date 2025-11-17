import { useState } from "react";
import { ChevronDown } from "lucide-react";

const AccordionItem = ({ title, icon, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-3 px-4 hover:bg-gray-100 rounded-md transition"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-gray-700 font-medium">{title}</span>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-gray-600 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="pl-10 pb-3 text-sm text-gray-600">{children}</div>
      )}
    </div>
  );
};

export default AccordionItem;
