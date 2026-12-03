import { Link } from "react-router-dom";
import PageHeader from "./PageHeader.jsx";
import { Panel } from "./ui.jsx";
import { useEmployees } from "./EmployeesContext.js";

export default function Home() {
  const { employees } = useEmployees();
  const deptCount = new Set(employees.map((e) => e.dept)).size;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home" }]}
        title="Know who works here"
        lede="Look people up, review their details, and keep the directory current."
      />
      <div className="mb-7 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        <Panel className="p-[18px]">
          <b className="block text-4xl leading-none">{employees.length}</b>
          <span className="text-muted">People in the directory</span>
        </Panel>
        <Panel className="p-[18px]">
          <b className="block text-4xl leading-none">{deptCount}</b>
          <span className="text-muted">Departments represented</span>
        </Panel>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3.5">
        {[
          { to: "/employees", t: "Browse employees", d: "Search the full list and open a profile." },
          { to: "/employees?add=1", t: "Add an employee", d: "Create a new record for someone who just joined." },
        ].map((c) => (
          <Link key={c.to} to={c.to} className="block rounded-2xl border border-line bg-surface p-5 hover:border-brand">
            <strong className="mb-1 block text-lg">{c.t}</strong>
            <span className="text-muted">{c.d}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
