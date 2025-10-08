import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../hooks";
import { loginSuccess } from "../store/slices/authSlice";
import "bootstrap/dist/css/bootstrap.min.css";

const PRESET = { username: "admin", password: "password" };

export const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const stored = localStorage.getItem("credentials");
    if (!stored) localStorage.setItem("credentials", JSON.stringify(PRESET));
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const stored = JSON.parse(localStorage.getItem("credentials") || "{}");
    if (username === stored.username && password === stored.password) {
      dispatch(loginSuccess({ username }));
      navigate("/dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-sm border-0 p-4" style={{ width: "350px" }}>
        <h3 className="text-center mb-4 text-primary fw-bold">Login</h3>

        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-semibold rounded-pill"
          >
            Login
          </button>
        </form>

        {error && (
          <div className="alert alert-danger mt-3 text-center py-2">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};
