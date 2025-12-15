import { Navigate } from "react-router-dom";

export default function SellerRoute({ children }) {
  const stored = JSON.parse(localStorage.getItem("user"));
  const role = stored?.user?.role;

  if (!role || role.toLowerCase() !== "seller") {
    return <Navigate to="/" replace />;
  }

  return children;
}
