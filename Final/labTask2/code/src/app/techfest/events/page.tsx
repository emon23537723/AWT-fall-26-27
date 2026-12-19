"use client";

import { useMemo, useState } from "react";
import { EventCard } from "../components/EventCard";
import { categories, events, type CategoryFilter } from "../data";

export default function EventsPage() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const visibleEvents = useMemo(
    () => (category === "All" ? events : events.filter((event) => event.category === category)),
    [category],
  );

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-7">
        <p className="text-sm font-semibold text-blue-700">Find your next experience</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">All events</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Browse the TechFest programme and choose the event that interests you.
        </p>
      </div>

      <div aria-label="Filter events by category" className="mb-6 flex flex-wrap gap-2">
        {categories.map((item) => {
          const isSelected = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setCategory(item)}
              className={
                isSelected
                  ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  : "rounded-full border border-blue-600 bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              }
            >
              {item}
            </button>
          );
        })}
      </div>

      <p className="mb-4 text-sm text-slate-500" aria-live="polite">
        Showing {visibleEvents.length} {visibleEvents.length === 1 ? "event" : "events"}
        {category !== "All" ? ` in ${category}` : ""}
      </p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </main>
  );
}
