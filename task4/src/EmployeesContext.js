import { createContext, useContext } from "react";

export const DEPARTMENTS = ["Engineering", "Finance", "Operations", "People", "Support"];

export const EmployeesContext = createContext(null);

export const useEmployees = () => useContext(EmployeesContext);
