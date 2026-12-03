import React from "react";

export default function Button({ className = "" }) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/faizan.pdf";
    link.setAttribute("download", "Faizan_Resume.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-800 border border-slate-300 text-sm sm:text-base font-medium hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer ${className}`}
    >
      Download Resume
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
        />
      </svg>
    </button>
  );
}