import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import { supabase } from "./supabaseClient";
import supabase from "./supabaseClient";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import SidebarMenu from "./components/SidebarMenu";
import OffCanvasMenu from "./components/OffCanvasMenu";

// import "ag-grid-community/styles/ag-grid.css";
// import "ag-grid-community/styles/ag-theme-alpine.css";

// import "ag-grid-community/dist/styles/ag-grid.css";
// import "ag-grid-community/dist/styles/ag-theme-alpine.css";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";

export default function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => setSession(session));

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <AuthProvider>
      <Router>
        {session ? (
          <div style={{ display: "flex", minHeight: "100vh" }}>
            {/* Sidebar for large screens */}
            <div className="d-none d-md-block">
              <OffCanvasMenu />
              {/* <SidebarMenu /> */}
            </div>
            {/* OffCanvas button for mobile */}
            <div className="d-md-none">
              <OffCanvasMenu />
            </div>

            <div style={{ flex: 1, padding: 20 }}>
              <Routes>
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" />} />

                {/* Protected route : wrapper that checks if the user is logged in */}
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
          </div>
        ) : (
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </Router>
    </AuthProvider>
  );
}
