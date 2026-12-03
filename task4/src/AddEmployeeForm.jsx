import { useState } from "react";
import { Button, Panel, inputClass } from "./ui.jsx";
import { DEPARTMENTS, useEmployees } from "./EmployeesContext.js";

const EMPTY = { name: "", role: "", dept: "", email: "", start: "" };

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = "Enter the employee’s full name.";
  if (!v.role.trim()) errors.role = "Enter a job title.";
  if (!v.dept) errors.dept = "Choose a department.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.trim())) errors.email = "Enter a valid email, like name@company.com.";
  if (!v.start) errors.start = "Pick a start date.";
  return errors;
}

// Defined outside the form so inputs keep focus while typing
function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">{label}</label>
      {children}
      <p className="mt-1 min-h-5 text-sm text-danger">{error}</p>
    </div>
  );
}

export default function AddEmployeeForm({ onSaved, onCancel }) {
  const { addEmployee } = useEmployees();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    onSaved(addEmployee({ ...values, name: values.name.trim(), role: values.role.trim(), email: values.email.trim() }));
  };

  return (
    <Panel>
      <form onSubmit={submit} noValidate className="grid gap-3 p-6">
        <h2 className="text-2xl font-bold">Add employee</h2>
        <p className="-mt-2 mb-1 text-muted">All fields are required.</p>
        <Field id="name" label="Full name" error={errors.name}>
          <input id="name" className={inputClass} value={values.name} onChange={set("name")} autoComplete="off" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="role" label="Role" error={errors.role}>
            <input id="role" className={inputClass} value={values.role} onChange={set("role")} autoComplete="off" />
          </Field>
          <Field id="dept" label="Department" error={errors.dept}>
            <select id="dept" className={inputClass} value={values.dept} onChange={set("dept")}>
              <option value="">Choose one</option>
              {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="email" label="Work email" error={errors.email}>
            <input id="email" type="email" className={inputClass} value={values.email} onChange={set("email")} autoComplete="off" />
          </Field>
          <Field id="start" label="Start date" error={errors.start}>
            <input id="start" type="date" className={inputClass} value={values.start} onChange={set("start")} />
          </Field>
        </div>
        <div className="flex gap-2.5">
          <Button type="submit">Save employee</Button>
          <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </Panel>
  );
}
