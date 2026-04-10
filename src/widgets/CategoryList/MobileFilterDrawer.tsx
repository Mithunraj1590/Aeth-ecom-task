"use client";

import { useEffect, useState } from "react";
import CategoryFilterSidebar from "@/components/CategoryFilterSidebar";

function FilterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M7 12h10m-7 5h4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MobileFilterDrawer({ iconOnly = false }: { iconOnly?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`inline-flex items-center justify-center border border-black/15 bg-[#F0F0F0] text-black lg:hidden ${
          iconOnly
            ? "h-10 w-10 rounded-full"
            : "h-10 gap-2 rounded-md px-3 text-sm font-medium"
        }`}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open filters"
      >
        <FilterIcon />
        {iconOnly ? null : "Filters"}
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-4 shadow-2xl sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="m-0 text-base font-semibold text-black">Filters</h3>
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-black/60 hover:bg-black/5 hover:text-black"
                aria-label="Close filters"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>
            <CategoryFilterSidebar />
          </div>
        </div>
      ) : null}
    </>
  );
}
