import React, { useState } from "react";

function Register({ onSuccess, goToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleRegister = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      alert(data.message);
      if (res.status === 201 && onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error("Register error:", err);
      alert("Registration failed. Please try again.");
    }
  };
  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)}/><br />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/><br />
      <button onClick={handleRegister}>Register</button>
      <p>Already have an account? <button onClick={goToLogin}>Login</button></p>
    </div>
  );
}

export default Register;
