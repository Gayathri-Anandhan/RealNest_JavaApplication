import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddProperty from "./pages/Addproperty";
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard";
import UserControl from "./pages/usercontrol";
import { Navigate, useLocation } from "react-router-dom";

// function ProtectedRoute({ children, allowedRole }) {
//   const role = localStorage.getItem("role");
//   if (role !== allowedRole) return <Navigate to="/" />;
//   return children;
// }


function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const location = useLocation();

  //  Not logged in → go to login AND remember where they were going
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but wrong role
  if (role !== allowedRole) {
    if (role === "admin") return <Navigate to="/user-control" replace />;
    if (role === "user") return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-property" element={<AddProperty />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login/:id" element={<Login />} />
        <Route path="/add-property/:id" element={<AddProperty />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRole="user">
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/user-control" element={
          <ProtectedRoute allowedRole="admin">
            <UserControl />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

export default App;