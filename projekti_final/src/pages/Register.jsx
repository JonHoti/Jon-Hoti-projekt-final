import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    register(email, "password");
    nav("/");
  };

  return (
    <form onSubmit={submit} className="auth-form">
      <h1>Register</h1>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">Register</button>
    </form>
  );
}
