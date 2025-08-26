import "./Quotecard.scss";

type QuoteProps = {
  quote: string;
  author: string;
};

export function QuoteCard({ quote, author }: QuoteProps) {
  return (
    <div className="quote-card">
      <p className="quote-text">“{quote}”</p>
      <p className="quote-author">{author}</p>
    </div>
  );
}
