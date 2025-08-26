import { useEffect } from "react";
import { TaskCard } from "./TaskCard";
import { observer } from "mobx-react-lite";
import { useStore } from "@stores/RootStore";
import { Loader } from "@components/Loader";
import "./Tasks.scss";

export const Tasks = observer(() => {
  const { taskStore, themeStore } = useStore();

  useEffect(() => {
    if (taskStore.todos.length === 0) {
      taskStore.fetchTasks();
    }
  }, [taskStore]);

  if (!taskStore) return null;
  if (taskStore.loading) return <Loader />;
  if (!taskStore.total) return null;

  return (
    <>
      <div className="task-grid">
        {taskStore?.todos.map((todo) => (
          <TaskCard
            key={todo.id}
            id={todo.id}
            todo={todo.todo}
            completed={todo.completed}
            userId={todo.userId}
            theme={themeStore.theme}
          />
        ))}
      </div>
    </>
  );
});
