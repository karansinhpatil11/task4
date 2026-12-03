import { useRef, useState } from "react";
import { EmployeesContext } from "./EmployeesContext.js";

const SEED = [
  { id: 1, name: "Karansinh Patil", role: "Operations Lead", dept: "Operations", email: "karansinh.d@example.com", start: "2019-06-03" },
  { id: 2, name: "Arjun Patil", role: "Frontend Engineer", dept: "Engineering", email: "arjun.p@example.com", start: "2022-01-17" },
  { id: 3, name: "Sahil Kulkarni", role: "Payroll Specialist", dept: "Finance", email: "sahil.k@example.com", start: "2021-09-06" },
  { id: 4, name: "Rohan Jadhav", role: "Support Associate", dept: "Support", email: "rohan.j@example.com", start: "2023-04-24" },
  { id: 5, name: "Shubham Bhosale", role: "Recruiter", dept: "People", email: "shubham.b@example.com", start: "2020-11-02" },
];

export function EmployeesProvider({ children }) {
  const [employees, setEmployees] = useState(SEED);
  const nextId = useRef(SEED.length + 1);

  const addEmployee = (data) => {
    const employee = { ...data, id: nextId.current++ };
    setEmployees((list) => [...list, employee]);
    return employee;
  };
  const removeEmployee = (id) => setEmployees((list) => list.filter((e) => e.id !== id));
  const clearEmployees = () => setEmployees([]);
  const getEmployee = (id) => employees.find((e) => e.id === Number(id));

  return (
    <EmployeesContext.Provider value={{ employees, addEmployee, removeEmployee, clearEmployees, getEmployee }}>
      {children}
    </EmployeesContext.Provider>
  );
}