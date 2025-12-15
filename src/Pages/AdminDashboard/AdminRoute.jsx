export default function AdminRoute({ children }) {
  const stored = JSON.parse(localStorage.getItem("user"));

  // user.user.role
  const role = stored?.user?.role;

  if (!role || role.toLowerCase() !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
