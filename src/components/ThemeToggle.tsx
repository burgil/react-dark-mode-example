import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext"

const ThemeToggle = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <button onClick={toggleTheme} style={{ padding: '8px 16px', cursor: 'pointer' }}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
    )
}

export default ThemeToggle;