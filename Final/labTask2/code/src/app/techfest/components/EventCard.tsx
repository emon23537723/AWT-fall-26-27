import { CalendarDays, MapPin, Users } from "lucide-react";
import type { TechFestEvent } from "../data";
import { CategoryBadge } from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export function EventCard({ event }: { event: TechFestEvent }) {
  const isFull = event.booked >= event.seats;
  const remainingSeats = Math.max(0, event.seats - event.booked);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-within:shadow-xl sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <CategoryBadge category={event.category} />
        {isFull ? (
          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">Sold out</span>
        ) : (
          <span className="text-xs font-medium text-slate-500">{remainingSeats} seats left</span>
        )}
      </div>

      <h2 className="text-lg font-bold leading-snug text-slate-900">{event.title}</h2>

      <div className="mt-3 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
          <span>{event.date}, 2026</span>
        </p>
        <p className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
          <span>{event.venue}</span>
        </p>
        <p className="flex items-center gap-2">
          <Users aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
          <span>
            {event.booked} of {event.seats} registered
          </span>
        </p>
      </div>

      <div className="mt-5">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <button
        type="button"
        disabled={isFull}
        className={
          isFull
            ? "mt-5 inline-flex min-h-10 cursor-not-allowed items-center justify-center rounded-lg bg-gray-300 px-4 py-2 text-sm font-semibold text-gray-600"
            : "mt-5 inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        }
      >
        {isFull ? "Sold out" : "Book"}
      </button>
    </article>
  );
}
