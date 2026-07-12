
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Society from "./pages/Society";
import Block from "./pages/Block";
import Flat from "./pages/Flat";
import Emergency from "./pages/Emergency";
import EmergencyContacts from "./pages/EmergencyContacts";
import SOS from "./pages/SOS";
import Notifications from "./pages/Notifications";

import RegistrationSuccess from "./pages/RegistrationSuccess";
import VerificationPending from "./pages/VerificationPending";
import RegistrationError from "./pages/RegistrationError";

import ResidentApproval from "./pages/ResidentApproval";
import ProfileSetup from "./pages/ProfileSetup";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Registration */}
        <Route path="/registration-success" element={<RegistrationSuccess />} />
        <Route path="/verification-pending" element={<VerificationPending />} />
        <Route path="/registration-error" element={<RegistrationError />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />

        <Route
          path="/society"
          element={
            <ProtectedRoute>
              <Society />
            </ProtectedRoute>
          }
        />

        <Route
          path="/block"
          element={
            <ProtectedRoute>
              <Block />
            </ProtectedRoute>
          }
        />

        <Route
          path="/flat"
          element={
            <ProtectedRoute>
              <Flat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resident-approval"
          element={
            <ProtectedRoute>
              <ResidentApproval />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile-setup"
          element={
            <ProtectedRoute>
              <ProfileSetup />
            </ProtectedRoute>
          }
        />

        <Route
          path="/emergency"
          element={
            <ProtectedRoute>
              <Emergency />
            </ProtectedRoute>
          }
        />

        <Route
          path="/emergency-contacts"
          element={
            <ProtectedRoute>
              <EmergencyContacts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sos"
          element={
            <ProtectedRoute>
              <SOS />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;