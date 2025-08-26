import { useState } from "react";
import { Tasks } from "./Tasks";
import { Quotes } from "./Qoutes";
import { useStore } from "@stores/Rootstore";
import { observer } from "mobx-react-lite";
import { Total } from "@components/Total";

export const List = observer(() => {
  const { uiStore,  taskStore, quoteStore} = useStore();

  return (
    <>
      <Total />
      {taskStore.todos.length === 0 || quoteStore.quotes.length === 0 && <div>No data</div>} 
      {uiStore.view === "tasks" ? <Tasks /> :  <Quotes />}
    </>
  );
});
