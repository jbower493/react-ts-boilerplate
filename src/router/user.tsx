import { Navigate, Route, Routes } from "react-router";
import { Dashboard } from "../pages/dashboard";
import { Account } from "../pages/dashboard/account";

export function UserRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="account" element={<Account />} />
      </Route>
    </Routes>
  );
}
