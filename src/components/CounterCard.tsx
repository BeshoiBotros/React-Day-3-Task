import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { increment, reset } from "../store/slices/counterSlice";
import "bootstrap/dist/css/bootstrap.min.css";

export const CounterCard: React.FC = () => {
  const value = useAppSelector((s) => s.counter.value);
  const dispatch = useAppDispatch();
  return (
    <div className="card shadow-sm border-0" style={{ maxWidth: "280px" }}>
      <div className="card-body text-center">
        <h4 className="card-title mb-3 fw-bold text-primary">Counter</h4>

        <div className="display-5 fw-semibold mb-4 text-dark">{value}</div>

        <div className="d-flex justify-content-center gap-3">
          <button
            className="btn btn-success px-4 fw-semibold rounded-pill"
            onClick={() => dispatch(increment(1))}
          >
            +1
          </button>
          <button
            className="btn btn-outline-secondary px-4 fw-semibold rounded-pill"
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
