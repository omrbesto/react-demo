import { use } from "react"
import { ThemeContext } from "./ThemeContext";

export const Box = () => {
    const theme = use(ThemeContext);
    return (
        <div style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}>
            Box Component
        </div>
    )
}