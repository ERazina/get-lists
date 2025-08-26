import { useStore } from "@stores/Rootstore";
import { observer } from "mobx-react-lite";

export const Total = observer(() => {
  const { taskStore, quoteStore, uiStore } = useStore();
  const total = uiStore.view === "tasks" ? taskStore.total : quoteStore.total;

  if (!total) return null;

  return <div>{`Total: ${total}`}</div>;
});
