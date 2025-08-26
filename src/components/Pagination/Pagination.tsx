import { observer } from "mobx-react-lite";
import { useStore } from "@stores/RootStore";
import "./Pagination.scss";

export const Pagination = observer(() => {
  const { taskStore, quoteStore, uiStore } = useStore();

  const store = uiStore.view === "tasks" ? taskStore : quoteStore;

  const handlePrev = () => {
    store.prevPage();
  };

  const handleNext = () => {
    store.nextPage();
  };

  return (
    <div className="pagination">
      <button className="btn" onClick={handlePrev} disabled={store.page <= 1}>
        ← Предыдущие
      </button>
      <span>
        Страница {store.page} из {store.totalPages}
      </span>
      <button
        className="btn"
        onClick={handleNext}
        disabled={store.page >= store.totalPages}
      >
        Следующие →
      </button>
    </div>
  );
});
