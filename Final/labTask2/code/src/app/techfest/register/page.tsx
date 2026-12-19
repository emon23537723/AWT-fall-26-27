"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, UserRound, Mail, TicketCheck } from "lucide-react";
import { events } from "../data";

type FormErrors = {
  name?: string;
  email?: string;
  eventId?: string;
};

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventId, setEventId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [registeredFor, setRegisteredFor] = useState("");

  function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const selectedEvent = events.find((event) => String(event.id) === eventId);
    if (!selectedEvent) {
      nextErrors.eventId = "Please choose an event.";
    } else if (selectedEvent.booked >= selectedEvent.seats) {
      nextErrors.eventId = "That event is sold out. Please choose another.";
    }

    setErrors(nextErrors);
    setRegisteredFor("");

    if (Object.keys(nextErrors).length > 0 || !selectedEvent) return;
    setRegisteredFor(selectedEvent.title);
  }

  function clearError(field: keyof FormErrors) {
    setErrors((current) => ({ ...current, [field]: undefined }));
    setRegisteredFor("");
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
        <div className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700">
          <TicketCheck aria-hidden="true" className="size-6" />
        </div>
        <p className="text-center text-sm font-semibold text-blue-700">AIUB TechFest 2026</p>
        <h1 className="mt-1 text-center text-2xl font-bold tracking-tight text-slate-900">Register for an event</h1>
        <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-6 text-slate-600">
          Enter your details and select an event to reserve your place.
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Name</label>
            <div className={
              errors.name
                ? "flex min-h-12 items-center gap-3 rounded-xl border border-red-500 bg-white px-3.5 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-1"
                : "flex min-h-12 items-center gap-3 rounded-xl border border-slate-300 bg-white px-3.5 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-1"
            }>
              <UserRound aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
              <input
                id="name"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => { setName(event.target.value); clearError("name"); }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                placeholder="Enter your name"
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
            {errors.name && <p id="name-error" role="alert" className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email</label>
            <div className={
              errors.email
                ? "flex min-h-12 items-center gap-3 rounded-xl border border-red-500 bg-white px-3.5 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-1"
                : "flex min-h-12 items-center gap-3 rounded-xl border border-slate-300 bg-white px-3.5 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-1"
            }>
              <Mail aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                value={email}
                onChange={(event) => { setEmail(event.target.value); clearError("email"); }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                placeholder="name@example.com"
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
            {errors.email && <p id="email-error" role="alert" className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="event" className="mb-2 block text-sm font-medium text-slate-700">Choose an event</label>
            <select
              id="event"
              name="event"
              value={eventId}
              onChange={(event) => { setEventId(event.target.value); clearError("eventId"); }}
              aria-invalid={Boolean(errors.eventId)}
              aria-describedby={errors.eventId ? "event-error" : undefined}
              className={
                errors.eventId
                  ? "min-h-12 w-full rounded-xl border border-red-500 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                  : "min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
              }
            >
              <option value="">Select an available event</option>
              {events.map((event) => (
                <option key={event.id} value={event.id} disabled={event.booked >= event.seats}>
                  {event.title}{event.booked >= event.seats ? " (Sold out)" : ""}
                </option>
              ))}
            </select>
            {errors.eventId && <p id="event-error" role="alert" className="mt-1.5 text-sm text-red-600">{errors.eventId}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            Complete registration
          </button>
        </form>

        {registeredFor && (
          <div role="status" className="mt-5 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            <p className="text-sm leading-6">
              You’re registered for <span className="font-bold">{registeredFor}</span>. We look forward to seeing you, {name.trim()}!
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
