import { Link, NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/employees", label: "Employees" },
];

const linkClass = ({ isActive }) =>
  "rounded-full px-3.5 py-2 font-medium transition-colors " +
  (isActive
    ? "bg-accent font-bold text-[#2a1f00]"
    : "text-brand-ink/85 hover:bg-white/15 hover:text-brand-ink");

export default function Layout() {
  return (
    <>
      <header className="sticky top-0 z-10 bg-brand text-brand-ink">
        <nav aria-label="Main" className="mx-auto flex min-h-15 max-w-5xl flex-wrap items-center gap-2 px-5">
          <Link to="/" className="mr-auto py-2 text-xl font-bold tracking-tight">
            Staffroom
          </Link>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-5 pb-16 pt-7">
        <Outlet />
      </main>
    </>
  );
}
