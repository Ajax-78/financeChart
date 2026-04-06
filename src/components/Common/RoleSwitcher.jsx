import { useState } from "react";
import { useApp } from "../../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole } = useApp();
  const [open, setOpen] = useState(false);

  const options = [
    { label: "Viewer", value: "viewer" },
    { label: "Admin", value: "admin" },
  ];

  const selected = options.find((opt) => opt.value === role);

  return (
    <div className="relative w-full sm:w-52">
      
      
      <label className="block text-xs font-semibold text-gray-500 mb-1">
        User Role
      </label>

      
      <div
        onClick={() => setOpen(!open)}
        className="
          flex items-center justify-between
          px-4 py-2
          rounded-lg
          cursor-pointer
          text-white text-sm font-medium

          bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
          shadow-md

          hover:opacity-95
          transition
        "
      >
        <span className="flex items-center gap-2">
          <span>{selected.icon}</span>
          {selected.label}
        </span>
        <span>▼</span>
      </div>

      
      {open && (
        <div className="
          absolute z-50 mt-2 w-full
          bg-white
          rounded-lg
          shadow-lg
          border
          overflow-hidden
        ">
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                setRole(opt.value);
                setOpen(false);
              }}
              className={`
                flex items-center gap-2
                px-4 py-2
                text-sm
                cursor-pointer
                transition

                ${
                  role === opt.value
                    ? "bg-indigo-100 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              <span>{opt.icon}</span>
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoleSwitcher;