import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ManagerSummaryCard from "../../components/ManagerSummaryCard";
import { getManagerDashboard } from "../../services/manager.service";

import "./ManagerDashboard.css";

function ManagerDashboard() {

    const [summary, setSummary] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const response =
                    await getManagerDashboard();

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

            <div className="summary-grid">

                <ManagerSummaryCard
                    title="Submitted"
                    value={summary.submitted}
                />

                <ManagerSummaryCard
                    title="Approved"
                    value={summary.approved}
                />

                <ManagerSummaryCard
                    title="Rejected"
                    value={summary.rejected}
                />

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