import React from "react";
import DashboardLayout from "./components/Layout/DashboardLayout";
import MonthlyDashboard from "./components/Dashboard/MonthlyDashboard";
import { ThemeContextProvider } from "./theme/ThemeContext";

export default function App() {
  return (
    <ThemeContextProvider>
      <DashboardLayout>
        <MonthlyDashboard />
      </DashboardLayout>
    </ThemeContextProvider>
  );
}
