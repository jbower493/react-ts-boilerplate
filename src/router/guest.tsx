import { Navigate, Route, Routes } from "react-router";
import { Login } from "../pages/login";

export function GuestRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
