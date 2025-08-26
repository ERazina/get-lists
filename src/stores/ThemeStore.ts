import { makeAutoObservable } from "mobx";

type ThemeType = "light" | "dark";

class ThemeStore {
  theme: ThemeType = "light";

  constructor() {
    makeAutoObservable(this);
    this.applyTheme();
  }

  toggleTheme() {
    this.theme = this.theme === "light" ? "dark" : "light";
    this.applyTheme();
  }

  setTheme(newTheme: ThemeType) {
    this.theme = newTheme;
    this.applyTheme();
  }

  private applyTheme() {
    document.documentElement.setAttribute("main-theme", this.theme);
  }
}

export const themeStore = new ThemeStore();
