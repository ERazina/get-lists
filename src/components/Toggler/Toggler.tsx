import { useState, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useStore } from "@stores/RootStore";
import "./Toggler.scss";

export const Toggler = observer(() => {
  const { themeStore } = useStore();

  const handleChange = () => {
    themeStore.toggleTheme();
  };

  return (
    <label className="switch">
      <input
        type="checkbox"
        onChange={handleChange}
        checked={themeStore.theme === "dark"}
      />
      <span className="slider round"></span>
    </label>
  );
});
