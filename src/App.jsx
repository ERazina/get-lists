import { ComboBox } from "@components/Combobox";
import { Toggler } from "@components/Toggler";
import { List } from "@components/List";
import { Pagination } from "@components/Pagination";
import "./App.css";

export const App = () => {
  return (
    <div className="App">
      <header className="header">
        <Toggler />
      </header>
      <main className="main">
        <ComboBox />
        <List />
        <Pagination />
      </main>
    </div>
  );
};
