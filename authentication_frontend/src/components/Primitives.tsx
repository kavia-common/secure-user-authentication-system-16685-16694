import React from "react";

type AlertProps = {
  type?: "info" | "error" | "success";
  message: string;
};

// PUBLIC_INTERFACE
export function Alert({ type = "info", message }: AlertProps) {
  /** Simple alert banner. */
  const map = {
    info: "bg-blue-50 text-blue-700 border-blue-200",
    error: "bg-red-50 text-red-700 border-red-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  } as const;

  return (
    <div className={`border rounded-md px-3 py-2 text-sm ${map[type]}`} role="alert" aria-live="polite">
      {message}
    </div>
  );
}

// PUBLIC_INTERFACE
export function Loader({ label = "Loading..." }: { label?: string }) {
  /** Accessible loading indicator. */
  return (
    <div className="flex items-center gap-3" role="status" aria-live="polite">
      <div className="loader" />
      <span className="text-secondary">{label}</span>
    </div>
  );
}
