import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { logout } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export const Header: React.FC = () => {
  const username = useAppSelector((s) => s.auth.username);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const doLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
<header>
  <nav className="navbar navbar-expand-lg navbar-dark bg-gradient bg-primary shadow-sm py-3">
    <div className="container-fluid">
      <a className="navbar-brand fw-bold fs-3 d-flex align-items-center" href="#">
        <i className="bi bi-speedometer2 me-2"></i> Dashboard
      </a>

      <div className="d-flex align-items-center ms-auto">
        {username && (
          <span className="me-4 text-white fw-semibold d-none d-sm-inline">
            👋 Hello, {username}
          </span>
        )}
        <button
          className="btn btn-outline-light px-4 py-2 fw-semibold rounded-pill hover-opacity"
          onClick={doLogout}
        >
          Logout
        </button>
      </div>
    </div>
  </nav>
</header>

  );
};
