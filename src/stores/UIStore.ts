import { makeAutoObservable } from "mobx";

export interface IUIStore {
  view: "quotes" | "tasks";
  setView(view: "quotes" | "tasks"): void;
}

class UIStore implements IUIStore {
  view: "quotes" | "tasks" = "quotes";

  constructor() {
    makeAutoObservable(this);
  }

  setView(view: "quotes" | "tasks") {
    this.view = view;
  }
}

export const uiStore = new UIStore();
