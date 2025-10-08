import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  addNote,
  toggleDone,
  removeNote,
  setNotes,
} from "../store/slices/notesSlice";

export const NotesCard: React.FC = () => {
  const items = useAppSelector((s) => s.notes.items);
  const dispatch = useAppDispatch();
  const [text, setText] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("notes");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        dispatch(setNotes(parsed));
      } catch {}
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(items));
  }, [items]);

  return (
    <div className="card shadow-sm border-0 p-4" style={{ maxWidth: "600px" }}>
      <h4 className="text-primary fw-bold mb-4 text-center">Notes</h4>

      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Write a note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="btn btn-success fw-semibold"
          onClick={() => {
            if (text.trim()) {
              dispatch(addNote({ text }));
              setText("");
            }
          }}
        >
          Add
        </button>
      </div>

      <ul className="list-group">
        {items.length > 0 ? (
          items.map((n) => (
            <li
              key={n.id}
              className={`list-group-item d-flex justify-content-between align-items-center ${
                n.done ? "list-group-item-success" : ""
              }`}
            >
              <span
                className={
                  n.done ? "text-decoration-line-through text-muted" : ""
                }
              >
                {n.text}
              </span>
              <div className="btn-group">
                <button
                  className={`btn btn-sm ${
                    n.done ? "btn-outline-secondary" : "btn-outline-primary"
                  }`}
                  onClick={() => dispatch(toggleDone({ id: n.id }))}
                >
                  {n.done ? "Undo" : "Done"}
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => dispatch(removeNote({ id: n.id }))}
                >
                  Remove
                </button>
              </div>
            </li>
          ))
        ) : (
          <li className="list-group-item text-center text-muted">
            No notes yet
          </li>
        )}
      </ul>
    </div>
  );
};
