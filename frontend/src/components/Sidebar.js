import { NavLink } from "react-router-dom";

function Sidebar(){
    return(
        <aside className="sidebar">
            <h5>Admin Dashboard</h5>

            <ul>
                <li>
                    <NavLink className="custom-link" to="/">
                        Games
                    </NavLink>
                </li>


                <li>
                    <NavLink className="custom-link" to="/authors">
                        Authors
                    </NavLink>
                </li>

                     <li>
                    <NavLink className="custom-link" to="/reviews">
                     Reviews
                    </NavLink>
                </li>

                  
            </ul>

        </aside>
    )
}

export default Sidebar;