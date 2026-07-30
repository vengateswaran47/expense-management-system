import { getUser } from "../utils/auth";

import "./Navbar.css";

function Navbar() {

    const user = getUser();

    return (

        <header className="navbar">

            <h2>

                Expense Management System

            </h2>

            <div className="navbar-right">

                <div className="user-details">

                    <span className="user-name">

                        {user?.fullName || "Guest"}

                    </span>

                    <span className="user-role">

                        {user?.role || ""}

                    </span>

                </div>

            </div>

        </header>

    );

}

export default Navbar;