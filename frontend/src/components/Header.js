
import { ThemeContext } from "../context/ThemeContext";
import { useContext } from "react";

 

function Header(){

    const {theme,toggleTheme} = useContext(ThemeContext) 

    return (
        <div>
              
       
                <header className= { theme === "dark" ? "header" : "header-light"}>
                    <h1>Header Component</h1>  

                

                </header>

              

        </div>
    )

    
}

export default Header;