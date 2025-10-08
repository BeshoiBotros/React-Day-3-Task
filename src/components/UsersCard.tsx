import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchUsers } from "../store/slices/usersSlice";

export const UsersCard: React.FC = () => {
  const { items, loading, error } = useAppSelector((s) => s.users);
  const dispatch = useAppDispatch();
  const [id, setId] = useState("");

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const doFetch = () => {
    const trimmed = id.trim();
    if (!trimmed) dispatch(fetchUsers());
    else dispatch(fetchUsers(trimmed));
  };

  return (
    <div className="card shadow-sm border-0 p-4" style={{ maxWidth: "600px" }}>
      <h4 className="text-primary fw-bold mb-4 text-center">Users</h4>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="User ID (leave empty for all)"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <button className="btn btn-primary fw-semibold" onClick={doFetch}>
          Fetch
        </button>
      </div>

      {loading && (
        <div className="text-center text-muted mb-3">
          <div className="spinner-border text-primary" role="status" />
          <div className="mt-2">Loading...</div>
        </div>
      )}

      {error && (
        <div className="alert alert-danger py-2 text-center" role="alert">
          {error}
        </div>
      )}

      {items.length > 0 ? (
        <ul className="list-group">
          {items.map((u) => (
            <li
              key={u.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <span className="fw-semibold text-dark">{u.name}</span>
                <div className="text-muted small">{u.email}</div>
              </div>
              <span className="badge bg-primary">{u.id}</span>
            </li>
          ))}
        </ul>
      ) : (
        !loading && <div className="text-center text-muted">No users found</div>
      )}
    </div>
  );
};
