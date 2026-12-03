import { Link } from "react-router-dom";

export default function PageHeader({ crumbs = [], title, lede, action }) {
  return (
    <>
      <div className="mb-1.5 text-sm text-muted">
        {crumbs.map((c, i) => (
          <span key={c.label}>
            {i > 0 && " / "}
            {c.to ? <Link to={c.to} className="hover:underline">{c.label}</Link> : c.label}
          </span>
        ))}
      </div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[clamp(1.8rem,5vw,2.6rem)] font-bold leading-[1.1] tracking-tight">{title}</h1>
          {lede && <p className="mt-2 max-w-prose text-muted">{lede}</p>}
        </div>
        {action}
      </div>
    </>
  );
}