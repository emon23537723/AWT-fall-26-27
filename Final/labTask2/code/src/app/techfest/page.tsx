import Link from "next/link";
import { ArrowRight, CalendarDays, Sparkles, Users, Layers3 } from "lucide-react";
import { EventCard } from "./components/EventCard";
import { categories, events } from "./data";

const stats = [
  {
    label: "Events",
    value: events.length,
    icon: CalendarDays,
  },
  {
    label: "Participants",
    value: events.reduce((total, event) => total + event.booked, 0),
    icon: Users,
  },
  {
    label: "Categories",
    value: categories.length - 1,
    icon: Layers3,
  },
];

export default function TechFestHomePage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-600 to-indigo-700 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14 lg:px-14">
        <div aria-hidden="true" className="absolute -right-16 -top-24 size-64 rounded-full border border-white/15 sm:size-80" />
        <div aria-hidden="true" className="absolute -bottom-36 right-28 size-64 rounded-full border border-white/10" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-sky-50">
            <Sparkles aria-hidden="true" className="size-4" /> AIUB · 2026
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Ideas meet innovation at TechFest.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-sky-50 sm:text-base sm:leading-7">
            Build, learn, and connect. Find your next challenge among coding competitions, hands-on workshops, and student showcases.
          </p>
          <Link
            href="/techfest/register"
            className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 transition-colors hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-700"
          >
            Register now <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section aria-label="Festival statistics" className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-2xl font-bold tracking-tight text-slate-900">{value}</p>
              <p className="text-sm text-slate-500">Total {label.toLowerCase()}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-10 sm:mt-12">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-700">Start exploring</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Featured events</h2>
          </div>
          <Link href="/techfest/events" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800">
            All events <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </main>
  );
}
