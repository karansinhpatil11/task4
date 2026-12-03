import { Avatar, Button, EmptyState, Panel } from "./ui.jsx";

const fmtDate = (d) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Details view that lives beside the list on the Employees page
export default function EmployeeDetailsPanel({ employee, flash, onClose, onRemove }) {
  if (!employee) {
    return (
      <Panel>
        <EmptyState
          title="Employee not found"
          text="This record may have been removed."
          action={<Button variant="ghost" onClick={onClose}>Close</Button>}
        />
      </Panel>
    );
  }

  const fields = [
    ["Department", employee.dept],
    ["Email", employee.email],
    ["Start date", fmtDate(employee.start)],
    ["Employee ID", `EMP-${String(employee.id).padStart(3, "0")}`],
  ];

  return (
    <Panel className="grid gap-6 p-6">
      {flash && (
        <div role="status" className="rounded-[10px] border border-accent bg-accent-soft px-3.5 py-2.5">
          {flash}
        </div>
      )}
      <div className="flex items-center gap-4">
        <Avatar name={employee.name} large />
        <div>
          <h2 className="text-2xl font-bold leading-tight">{employee.name}</h2>
          <p className="text-muted">{employee.role}</p>
        </div>
      </div>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-[18px]">
        {fields.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm text-muted">{k}</dt>
            <dd className="mt-0.5 break-words font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-2.5 border-t border-line pt-[18px]">
        <Button variant="ghost" onClick={onClose}>Close</Button>
        <Button variant="danger" onClick={() => onRemove(employee.id)}>Remove employee</Button>
      </div>
    </Panel>
  );
}
