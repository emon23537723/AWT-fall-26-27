import Link from "next/link";

export default function TechFestLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <header className="bg-slate-900 text-white shadow-sm">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        >
          <Link href="/techfest" className="shrink-0 text-lg font-bold tracking-tight sm:text-xl">
            AIUB <span className="text-sky-300">TechFest</span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium sm:gap-7">
            <Link href="/techfest" className="transition-colors hover:text-sky-300 focus-visible:text-sky-300">
              Home
            </Link>
            <Link href="/techfest/events" className="transition-colors hover:text-sky-300 focus-visible:text-sky-300">
              Events
            </Link>
            <Link href="/techfest/register" className="transition-colors hover:text-sky-300 focus-visible:text-sky-300">
              Register
            </Link>
          </div>
        </nav>
      </header>
      {children}
    </>
  );
}
