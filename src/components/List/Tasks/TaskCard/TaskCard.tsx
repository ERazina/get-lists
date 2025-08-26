import React from "react";
import "./TaskCard.scss";

type TaskCardProps = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
  theme: "light" | "dark";
};

export const TaskCard = ({ todo, completed, theme }: TaskCardProps) => {
  return (
    <div className={`task-card ${theme}`}>
      <div className="task-info">
        <span className={`task-text ${completed ? "completed" : ""}`}>
          {todo}
        </span>
      </div>
      <div className="status">
        {completed ? (
          <span className="status-completed">✔ Завершено</span>
        ) : (
          <span className="status-pending">• В процессе</span>
        )}
      </div>
    </div>
  );
};
