import { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("login");

  if (!user) {
    if (mode === "login") {
      return (
        <>
          <Login
            onLoggedIn={setUser}
            onSwitchToSignup={() => setMode("signup")}
          />
        </>
      );
    }
    return (
      <>
        <Signup
          onSignedUp={setUser}
          onSwitchToLogin={() => setMode("login")}
        />
      </>
    );
  }

  return <Dashboard user={user} />;
}
