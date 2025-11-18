import { createContext } from "react";

export const ThemeContext = createContext({
    theme: localStorage.getItem('theme') || 'light',
    toggleTheme: () => {}
});
