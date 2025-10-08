import React from "react";
import { useAppSelector } from "../hooks";
import { Header } from "./Header";
import { CounterCard } from "./CounterCard";
import { TimerCard } from "./TimerCard";
import { NotesCard } from "./NotesCard";
import { UsersCard } from "./UsersCard";
import { useNavigate } from "react-router-dom";

export const Dashboard: React.FC = () => {
  const auth = useAppSelector((s) => s.auth);
  const navigate = useNavigate();
  if (!auth.isAuthenticated) {
    navigate("/");
    return null;
  }

  return (
    <div>
      <Header />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          padding: 12,
        }}
      >
        <CounterCard />
        <TimerCard />
        <NotesCard />
        <UsersCard />
      </div>
    </div>
  );
};
