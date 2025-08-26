import { useEffect } from "react";
import { QuoteCard } from "./QuoteCard";
import { observer } from "mobx-react-lite";
import { useStore } from "@stores/RootStore";
import { Loader } from "@components/Loader";

export const Quotes = observer(() => {
  const { quoteStore } = useStore();
  if (!quoteStore) return;

  useEffect(() => {
    quoteStore.fetchQuotes();
  }, [quoteStore]);

  if (!quoteStore) return null;
  if (quoteStore.loading) return <Loader />;
  if (!quoteStore.total) return null;

  return (
    <>
      {quoteStore.quotes.map((quote) => (
        <QuoteCard
          key={quote.id}
          quote={quote.quote}
          author={quote.author}
        />
      ))}
    </>
  );
});
