import { makeAutoObservable, runInAction } from "mobx";
import { BASEURL } from "@constants";

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

export interface Quotes {
  quotes: Quote[];
  loading: boolean;
  page: number;
  limit: number;
  total: number;
}

class QuoteStore implements Quotes {
  quotes: Quote[] = [];
  loading = false;
  page = 1;
  limit = 10;
  total = 0;

  private cache: Record<number, Quote[]> = {};

  constructor() {
    makeAutoObservable(this);
  }

  get skip() {
    return (this.page - 1) * this.limit;
  }

  get totalPages() {
    return Math.ceil(this.total / this.limit);
  }

  async fetchQuotes(page: number = 1) {
    if (this.cache[page]) {
      runInAction(() => {
        this.quotes = this.cache[page];
        this.page = page;
      });
      return;
    }
    this.loading = true;
    try {
      const res = await fetch(
        `${BASEURL}/quotes?limit=${this.limit}&skip=${(page - 1) * this.limit}`
      );
      const data = await res.json();

      runInAction(() => {
        const quotes = Array.isArray(data.quotes) ? data.quotes : data;
        this.quotes = quotes;
        this.total =
          data.total ??
          (Array.isArray(data.quotes) ? data.quotes.length : data.length);
        this.page = page;
        this.cache[page] = quotes;
        this.loading = false;
      });
    } catch (e) {
      runInAction(() => (this.loading = false));
      console.error(e);
    }
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.fetchQuotes(this.page + 1);
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.fetchQuotes(this.page - 1);
    }
  }
}

export const quoteStore = new QuoteStore();
