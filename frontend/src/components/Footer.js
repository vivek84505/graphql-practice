import { ThemeContext } from "../context/ThemeContext";
import { useContext } from "react";

function Footer(){

    const {theme,toggleTheme} = useContext(ThemeContext)

    return(
        <footer className={theme === 'dark' ? "footer" : "footer-light"  }>
            <h4> Footer Component</h4>
        </footer>
    )
}

export default Footer;