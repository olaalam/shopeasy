import { Navigate } from "react-router-dom";

export default function BuyerRoute({ children }) {
  const stored = JSON.parse(localStorage.getItem("user"));
  const role = stored?.user?.role;

  if (!role || role.toLowerCase() !== "buyer") {
    return <Navigate to="/" replace />;
  }

  return children;
}
