import React, { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // simple mock login
    if (username === "admin" && password === "admin") {
      onLogin();
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Login Page</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <br />

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <br />

        <button type="submit">Login</button>
      </form>

      <p><b>Username:</b> admin</p>
      <p><b>Password:</b> admin</p>
    </div>
  );
}

export default Login;