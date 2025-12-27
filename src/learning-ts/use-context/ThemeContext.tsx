import { createContext } from "react";
import { theme } from "./theme";

export const ThemeContext = createContext(theme);

interface ThemeContextProviderProps {
    children: React.ReactNode;
}

export const ThemeContextProvider = ({ children }: ThemeContextProviderProps) => {
    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    );
}


// legacy use
export const ThemeContextConsumer = ThemeContext.Consumer;