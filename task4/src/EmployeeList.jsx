import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHeader from "./PageHeader.jsx";
import EmployeeDetailsPanel from "./EmployeeDetailsPanel.jsx";
import AddEmployeeForm from "./AddEmployeeForm.jsx";
import { Avatar, Button, EmptyState, Panel, inputClass } from "./ui.jsx";
import { useEmployees } from "./EmployeesContext.js";


export default function EmployeeList() {
  const { employees, clearEmployees, removeEmployee, getEmployee } = useEmployees();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [flash, setFlash] = useState("");

  const selectedId = params.get("id");
  const adding = params.get("add") === "1";
  const panelOpen = adding || selectedId !== null;
  const close = () => { setFlash(""); setParams({}); };

  const q = query.trim().toLowerCase();
  const shown = employees.filter((e) => !q || `${e.name} ${e.role} ${e.dept}`.toLowerCase().includes(q));

  let list;
  if (employees.length === 0) {
    list = (
      <EmptyState
        title="No employees yet"
        text="The directory is empty. Add the first person to get started."
        action={<Button onClick={() => setParams({ add: "1" })}>Add employee</Button>}
      />
    );
  } else if (shown.length === 0) {
    list = (
      <EmptyState
        title={`No one matches “${query}”`}
        text="Check the spelling or search by role or department instead."
        action={<Button variant="ghost" onClick={() => setQuery("")}>Clear search</Button>}
      />
    );
  } else {
    list = (
      <ul className="divide-y divide-line">
        {shown.map((e) => (
          <li key={e.id}>
            <Link
              to={`/employees?id=${e.id}`}
              onClick={() => setFlash("")}
              aria-current={String(e.id) === selectedId ? "true" : undefined}
              className="flex items-center gap-3.5 px-4 py-3.5 hover:bg-bg aria-[current=true]:bg-accent-soft"
            >
              <Avatar name={e.name} />
              <span className="min-w-0 flex-1">
                <b className="block">{e.name}</b>
                <span className="text-[.92rem] text-muted">{e.role}</span>
              </span>
              <span className="hidden whitespace-nowrap rounded-full border border-line px-2.5 py-0.5 text-sm xl:inline">
                {e.dept}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  let side;
  if (adding) {
    side = (
      <AddEmployeeForm
        onCancel={close}
        onSaved={(e) => { setFlash(`${e.name} was added to the directory.`); setParams({ id: String(e.id) }); }}
      />
    );
  } else if (selectedId !== null) {
    side = (
      <EmployeeDetailsPanel
        employee={getEmployee(selectedId)}
        flash={flash}
        onClose={close}
        onRemove={(id) => { removeEmployee(id); close(); }}
      />
    );
  } else {
    side = (
      <Panel className="hidden lg:block">
        <EmptyState title="No one selected" text="Pick someone from the list to see their details." />
      </Panel>
    );
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Employees" }]}
        title="Employees"
        lede={`${employees.length} ${employees.length === 1 ? "person" : "people"} in the directory.`}
        action={<Button onClick={() => { setFlash(""); setParams({ add: "1" }); }}>Add employee</Button>}
      />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* On small screens the list steps aside while the side panel is open */}
        <div className={panelOpen ? "hidden lg:block" : ""}>
          {employees.length > 0 && (
            <div className="mb-3.5 flex flex-wrap gap-2.5">
              <input
                type="search"
                aria-label="Search employees"
                placeholder="Search by name, role or department"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={`${inputClass} min-w-40 flex-1`}
              />
              <Button variant="ghost" onClick={() => { clearEmployees(); close(); }} title="Remove everyone to preview the empty state">
                Remove all
              </Button>
            </div>
          )}
          <Panel>{list}</Panel>
        </div>
        {side}
      </div>
    </>
  );
}
