import { NavLink } from "react-router-dom";

import "./Sidebar.css";

function Sidebar() {

    return (

        <aside className="sidebar">

            <NavLink to="/">
                Dashboard
            </NavLink>

            <NavLink to="/expenses">
                My Expenses
            </NavLink>

            <NavLink to="/categories">
                Categories
            </NavLink>

            <NavLink to="/reports">
                Reports
            </NavLink>
            <NavLink to="/expenses">
                 Expenses
            </NavLink>

        </aside>

    );

}

export default Sidebar;