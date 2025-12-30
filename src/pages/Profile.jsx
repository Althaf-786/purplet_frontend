import { useEffect, useState } from "react";
import api from "../services/api";

export default function Profile() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  // 🔐 Change password state
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Load user profile
  useEffect(() => {
    api.get("/users/me").then(res => {
      setFullName(res.data.fullName);
      setEmail(res.data.email);
    });
  }, []);

  // Update profile (name + email)
  const saveProfile = async () => {
    try {
      await api.put("/users/me", { fullName, email });
      alert("Profile updated successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };

  // Change password
  const changePassword = async () => {
    if (!password || !confirmPassword) {
      alert("Please fill all password fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      await api.put("/users/change-password", { password });
      alert("Password changed successfully");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <div>
      <h2>My Profile</h2>

      {/* Profile Section */}
      <div>
        <input
          placeholder="Full Name"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <button onClick={saveProfile}>Save Profile</button>
      </div>

      <hr />

      {/* Change Password Section */}
      <h3>Change Password</h3>

      <input
        type="password"
        placeholder="New Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm New Password"
        value={confirmPassword}
        onChange={e => setConfirmPassword(e.target.value)}
      />

      <button onClick={changePassword}>Change Password</button>
    </div>
  );
}

