import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("admin@erp.com");

  const [password, setPassword] =
    useState("Admin@123");

  const [error, setError] =
    useState("");

  async function handleSubmit(
    e: FormEvent
  ) {
    e.preventDefault();

    try {
      await login(email, password);

      navigate("/");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Login failed"
      );
    }
  }

  return (
    <div className="login-page">
      <motion.div
        className="login-card"
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 30
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
      >
        <div className="login-logo">
          E
        </div>

        <h1>
          Welcome back
        </h1>

        <p>
          Sign in to your ERP workspace
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email</label>

          <input
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <button
            className="login-button"
            type="submit"
          >
            Sign in
          </button>
        </form>
      </motion.div>
    </div>
  );
}