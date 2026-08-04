import { Link } from "react-router-dom";

import "./FinanceDashboard.css";

function FinanceDashboard() {

    return (

        <div className="finance-dashboard">

            <h1>

                Finance Dashboard

            </h1>

            <div className="finance-cards">

                <div className="finance-card">

                    <h3>

                        Manager Approved Expenses

                    </h3>

                    <p>

                        Review expenses approved by managers.

                    </p>

                    <Link to="/finance/expenses">

                        <button>

                            View Expenses

                        </button>

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default FinanceDashboard;