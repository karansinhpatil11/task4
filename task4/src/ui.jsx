const buttonVariants = {
  primary: "bg-brand text-brand-ink hover:opacity-90",
  ghost: "border border-line bg-surface text-ink hover:bg-bg",
  danger: "bg-danger text-white hover:opacity-90",
};

export const inputClass =
  "w-full rounded-xl border border-line bg-surface px-3 py-2 text-ink placeholder:text-muted focus:border-brand";

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-full px-4 py-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-60 ${buttonVariants[variant] ?? buttonVariants.primary} ${className}`}
      {...props}
    />
  );
}

export function Panel({ className = "", ...props }) {
  return (
    <section
      className={`overflow-hidden rounded-2xl border border-line bg-surface ${className}`}
      {...props}
    />
  );
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="grid justify-items-start gap-2.5 p-6">
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="text-muted">{text}</p>
      {action}
    </div>
  );
}

export function Avatar({ name, large = false }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-accent-soft font-bold text-ink ${large ? "size-14 text-lg" : "size-10 text-sm"}`}
    >
      {initials}
    </span>
  );
}
