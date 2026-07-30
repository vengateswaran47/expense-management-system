import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getDashboardSummary } from "../../services/manager.service";

import "./ManagerDashboard.css";

function ManagerDashboard() {

    const [summary, setSummary] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const response =
                    await getDashboardSummary();

                setSummary(response.data);

            } catch (error) {

                setError(

                    error.response?.data?.message ||

                    "Failed to load dashboard."

                );

            } finally {

                setLoading(false);

            }

        };

        fetchDashboard();

    }, []);

    if (loading) {

        return <h2>Loading...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="manager-dashboard">

            <h1>

                Manager Dashboard

            </h1>

            <div className="dashboard-cards">

                <div className="dashboard-card">

                    <h3>Submitted</h3>

                    <h2>

                        {summary.submittedExpenses}

                    </h2>

                </div>

                <div className="dashboard-card">

                    <h3>Approved</h3>

                    <h2>

                        {summary.approvedExpenses}

                    </h2>

                </div>

                <div className="dashboard-card">

                    <h3>Rejected</h3>

                    <h2>

                        {summary.rejectedExpenses}

                    </h2>

                </div>

            </div>

            <Link to="/manager/expenses">

                <button>

                    View Submitted Expenses

                </button>

            </Link>

        </div>

    );

}

export default ManagerDashboard;