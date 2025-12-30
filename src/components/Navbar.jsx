import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div>
      Logged in as: {user.fullName} ({user.role})
      <button onClick={logout}>Logout</button>
    </div>
  );
}

