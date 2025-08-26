import { useStore } from "@stores/RootStore";
import { observer } from "mobx-react-lite";

import "./ComboBox.scss";

export const ComboBox = observer(() => {
  const { uiStore } = useStore();
  return (
    <div className="combo-box">
      <select
        className="select"
        value={uiStore.view}
        onChange={(e) => uiStore.setView(e.target.value as "tasks" | "quotes")}
      >
        <option value="quotes">Цитаты</option>
        <option value="tasks">Список задач</option>
      </select>
    </div>
  );
});
