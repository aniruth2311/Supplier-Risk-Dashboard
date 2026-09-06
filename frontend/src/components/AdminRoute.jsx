import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const user =
    localStorage.getItem("user");

  const isStaff =
    localStorage.getItem("is_staff") ===
    "true";

  console.log(
    "AdminRoute User:",
    user
  );

  console.log(
    "AdminRoute isStaff:",
    isStaff
  );

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (!isStaff) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return children;
}

export default AdminRoute;