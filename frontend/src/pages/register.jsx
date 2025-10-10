import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!/@#$%^&*/.test(password)) {
      setMessage("Special character must include in password");
      setType("error");
      return;
    }
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some((u) => u.email === email)) {
      setMessage("Email already registered");
      setType("error");
      return;
    }
    const newUser = { name, password, email };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    setMessage("Registered Successfully");
    setType("success");
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div>
      <h1>Registration Form</h1>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="enter username"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="email"
          placeholder="enter email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="enter password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button>Register Now</button>
        <br />
        {message && (
          <p style={{ color: type === "error" ? "red" : "green" }}>{message}</p>
        )}
        <p>
          already have account?{" "}
          <span onClick={() => navigate("/login")}>login here</span>{" "}
        </p>
      </form>
    </div>
  );
}
