
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";

import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";

import LoadingScreen from "./components/common/LoadingScreen";
import Embers from "./components/common/Embers";
import CrimsonCursorTrail from "./components/common/CrimsonCursorTrail";
import Landing from "./pages/public/Landing";
import PublicLeaderboard from "./pages/public/PublicLeaderboard";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import ParticipantLayout from "./layouts/ParticipantLayout";
import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import Team from "./pages/participant/Team";
import SubmitProject from "./pages/participant/SubmitProject";
import MySubmissions from "./pages/participant/MySubmissions";

import JudgeLayout from "./layouts/JudgeLayout";
import {
  JudgeDashboard,
  JudgeAssignments,
  JudgeReview,
  JudgeEvaluations,
  JudgeLeaderboard,
} from "./pages/judge/JudgePages";

import AdminLayout from "./layouts/AdminLayout";
import {
  AdminDashboard,
  AdminUsers,
  AdminTeams,
  AdminSubmissions,
  AdminAssignments,
  AdminCriteria,
  AdminResults,
} from "./pages/admin/AdminPages";

function RoleRedirect() {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) return <LoadingScreen />;

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const role = user.role?.toUpperCase();

  if (role === "ADMIN") return <Navigate to="/admin" replace />;
  if (role === "JUDGE") return <Navigate to="/judge" replace />;
  if (role === "PARTICIPANT") {
    return <Navigate to="/participant" replace />;
  }

  return <Navigate to="/login" replace />;
}

function NotFound() {
  return (
    <main className="app-error">
      <h1>Lost Between the Scrolls?</h1>
      <p>The page you are looking for does not exist.</p>
      <button onClick={() => (window.location.href = "/")}>
        Return Home
      </button>
    </main>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="app">
      <Embers />
      <CrimsonCursorTrail />
      <ScrollToTop />
      <Routes>
        {/* PUBLIC PAGES */}
        <Route path="/" element={<Landing />} />
        <Route path="/leaderboard" element={<PublicLeaderboard />} />

        {/* AUTHENTICATION */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<RoleRedirect />} />

        {/* PARTICIPANT PORTAL */}
        <Route
          path="/participant"
          element={
            <ProtectedRoute allowedRoles={["PARTICIPANT"]}>
              <ParticipantLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ParticipantDashboard />} />
          <Route path="team" element={<Team />} />
          <Route path="submit" element={<SubmitProject />} />
          <Route path="submissions" element={<MySubmissions />} />
        </Route>

        {/* JUDGE PORTAL */}
        <Route
          path="/judge"
          element={
            <ProtectedRoute allowedRoles={["JUDGE"]}>
              <JudgeLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<JudgeDashboard />} />
          <Route path="assignments" element={<JudgeAssignments />} />
          <Route path="review/:projectId" element={<JudgeReview />} />
          <Route path="evaluations" element={<JudgeEvaluations />} />
          <Route path="leaderboard" element={<JudgeLeaderboard />} />
        </Route>

        {/* ADMIN PORTAL */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="teams" element={<AdminTeams />} />
          <Route path="submissions" element={<AdminSubmissions />} />
          <Route path="assignments" element={<AdminAssignments />} />
          <Route path="criteria" element={<AdminCriteria />} />
          <Route path="results" element={<AdminResults />} />
        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
