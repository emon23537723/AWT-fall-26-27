export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
  const percent = seats > 0 ? Math.min(100, Math.max(0, (booked / seats) * 100)) : 0;
  const isFull = seats > 0 && booked >= seats;
  const fillClasses = isFull
    ? "h-full rounded-full bg-red-500 transition-[width] duration-300"
    : "h-full rounded-full bg-blue-600 transition-[width] duration-300";

  return (
    <div
      role="progressbar"
      aria-label="Event seats booked"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      className="h-3 w-full overflow-hidden rounded-full bg-slate-200"
    >
      <div
        className={fillClasses}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
