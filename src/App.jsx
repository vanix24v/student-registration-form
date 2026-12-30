
import { useState } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    alert("Form submitted successfully!\nWelcome " + name);

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="container">

      <form onSubmit={handleSubmit}>

        <h2>Registration Form</h2>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit">Submit</button>

      </form>

    </div>
  );
}

export default App;
