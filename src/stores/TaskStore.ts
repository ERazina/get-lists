// по сути можно сделать paginatedStore чтобы избавиться от дублирования кода, но я уже не успеваю
import { makeAutoObservable, runInAction } from "mobx";
import { BASEURL } from "@constants";

export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

interface Todos {
  todos: Todo[];
  total: number;
}

class TaskStore implements Todos {
  todos: Todo[] = [];
  loading = false;
  page = 1;
  limit = 10;
  total = 0;

  private cache: Record<number, Todo[]> = {};

  constructor() {
    makeAutoObservable(this);
  }

  get skip() {
    return (this.page - 1) * this.limit;
  }

  get totalPages() {
    return Math.ceil(this.total / this.limit);
  }

  async fetchTasks(page: number = 1) {
    if (this.cache[page]) {
      runInAction(() => {
        this.todos = this.cache[page];
        this.page = page;
      });
      return;
    }
    this.loading = true;
    try {
      const res = await fetch(
        `${BASEURL}/todos?limit=${this.limit}&skip=${(page - 1) * this.limit}`
      );
      const data = await res.json();

      runInAction(() => {
        this.todos = Array.isArray(data.todos) ? data.todos : data;
        this.total = Array.isArray(data.todos) ? data.total : data.length;
        this.page = page;
        this.loading = false;
      });
    } catch (e) {
      runInAction(() => (this.loading = false));
      console.error(e);
    }
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.fetchTasks(this.page + 1);
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.fetchTasks(this.page - 1);
    }
  }
}

export const taskStore = new TaskStore();
