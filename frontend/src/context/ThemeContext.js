import {  createContext,useState } from "react";

export const ThemeContext = createContext()

export function ThemeProvider({children}) {

    const [theme,setTheme] = useState("light")

    function toggleTheme() {

        setTheme(theme === "dark" ? "light" : "dark")
    }

    
    return(

        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )


}