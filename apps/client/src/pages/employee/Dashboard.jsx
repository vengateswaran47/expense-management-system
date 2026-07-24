import { useEffect, useState } from "react";

import { getDashboardSummary } from "../../services/expense.service";

import "./Dashboard.css";

function Dashboard() {

    const [summary, setSummary] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchSummary = async () => {

            try {

                const response = await getDashboardSummary();

                setSummary(response.data);

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    "Failed to load dashboard."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchSummary();

    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (

        <div className="dashboard">

            <h1>Employee Dashboard</h1>

            <div className="cards">

                <div className="card">
                    <h3>Total Expenses</h3>
                    <p>{summary.totalExpenses}</p>
                </div>

                <div className="card">
                    <h3>Total Amount</h3>
                    <p>₹ {summary.totalAmount}</p>
                </div>

                <div className="card">
                    <h3>Draft</h3>
                    <p>{summary.draft}</p>
                </div>

                <div className="card">
                    <h3>Submitted</h3>
                    <p>{summary.submitted}</p>
                </div>

                <div className="card">
                    <h3>Manager Approved</h3>
                    <p>{summary.managerApproved}</p>
                </div>

                <div className="card">
                    <h3>Finance Approved</h3>
                    <p>{summary.financeApproved}</p>
                </div>

                <div className="card">
                    <h3>Rejected</h3>
                    <p>{summary.rejected}</p>
                </div>

                <div className="card">
                    <h3>Reimbursed</h3>
                    <p>{summary.reimbursed}</p>
                </div>

            </div>

        </div>

    );

}

export default Dashboard;