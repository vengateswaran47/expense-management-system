import { useEffect, useState } from "react";

import { getAdminDashboard } from "../../services/admin.service";

import "./AdminDashboard.css";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const response = await getAdminDashboard();

                setDashboard(response.data);

            } catch (err) {

               

                    setError(
                        err.response?.data?.message ||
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

        <div className="admin-dashboard">

            <h1>

                Admin Dashboard

            </h1>

            <p>

                Welcome to the Admin Panel

            </p>

            <div className="dashboard-cards">

                <div className="card">
                    <h3>Total Users</h3>
                    <h1>{dashboard.totalUsers}</h1>
                </div>

                <div className="card">
                    <h3>Total Categories</h3>
                    <h1>{dashboard.totalCategories}</h1>
                </div>

                <div className="card">
                    <h3>Total Expenses</h3>
                    <h1>{dashboard.totalExpenses}</h1>
                </div>

                <div className="card">
                    <h3>Draft Expenses</h3>
                    <h1>{dashboard.draftExpenses}</h1>
                </div>

                <div className="card">
                    <h3>Submitted</h3>
                    <h1>{dashboard.submittedExpenses}</h1>
                </div>

                <div className="card">
                    <h3>Approved</h3>
                    <h1>{dashboard.approvedExpenses}</h1>
                </div>

                <div className="card">
                    <h3>Rejected</h3>
                    <h1>{dashboard.rejectedExpenses}</h1>
                </div>

                <div className="card">
                    <h3>Reimbursed</h3>
                    <h1>{dashboard.reimbursedExpenses}</h1>
                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;