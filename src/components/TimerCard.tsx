import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { start, pause, tick, resetTimer } from "../store/slices/timerSlice";

export const TimerCard: React.FC = () => {
  const { seconds, running } = useAppSelector((s) => s.timer);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => dispatch(tick()), 1000);
    return () => clearInterval(id);
  }, [running, dispatch]);

  return (
    <div
      className="card shadow-sm border-0 p-4 text-center"
      style={{ maxWidth: "400px" }}
    >
      <h4 className="text-primary fw-bold mb-3">Timer</h4>

      <div className="display-5 fw-semibold mb-4 text-dark">{seconds}s</div>

      <div className="d-flex justify-content-center gap-3">
        <button
          className="btn btn-success px-4 fw-semibold rounded-pill"
          onClick={() => dispatch(start())}
        >
          Start
        </button>
        <button
          className="btn btn-warning px-4 fw-semibold rounded-pill text-white"
          onClick={() => dispatch(pause())}
        >
          Pause
        </button>
        <button
          className="btn btn-outline-secondary px-4 fw-semibold rounded-pill"
          onClick={() => dispatch(resetTimer())}
        >
          Reset
        </button>
      </div>
    </div>
  );
};
