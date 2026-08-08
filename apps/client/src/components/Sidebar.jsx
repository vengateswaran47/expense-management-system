import {
    NavLink,
    useNavigate,
} from "react-router-dom";

import {
    getUser,
    logout,
} from "../utils/auth";

import "./Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    const user = getUser();

    const role = user?.role;

    const handleLogout = () => {

        logout();

        navigate("/login", {
            replace: true,
        });

    };

    return (

        <aside className="sidebar">

            {
                role === "Employee" && (
                    <>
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
                    </>
                )
            }

            {
                role === "Manager" && (
                    <>
                        <NavLink to="/manager">
                            Dashboard
                        </NavLink>

                        <NavLink to="/manager/expenses">
                            Submitted Expenses
                        </NavLink>
                    </>
                )
            }

            {
                role === "Finance" && (
                    <>
                        <NavLink to="/finance">
                            Dashboard
                        </NavLink>

                        <NavLink to="/finance/expenses">
                            Approved Expenses
                        </NavLink>
                    </>
                )
            }

            {
                role === "Admin" && (
                    <>
                        <NavLink to="/admin">
                            Dashboard
                        </NavLink>

                        <NavLink to="/users">
                            Users
                        </NavLink>

                        <NavLink to="/admin/categories">
                            Categories
                        </NavLink>

                        <NavLink to="/admin/expenses">
                            Expense Management
                        </NavLink>

                        <NavLink to="/admin/users">
                            User Management
                        </NavLink>
                    </>
                )
            }

            <NavLink to="/profile">
                Profile
            </NavLink>

            <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
            >
                Logout
            </button>

        </aside>

    );

}

export default Sidebar;