import { useEffect, useState } from "react";

import { getAdminExpenses } from "../../services/admin.service";

import StatusBadge from "../../components/StatusBadge";

import "./AdminExpenses.css";

function AdminExpenses() {

    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {

        const fetchExpenses = async () => {

            try {

                const response = await getAdminExpenses(
                    search
                );

                setExpenses(response.data);

            } catch (error) {

                setError(

                    error.response?.data?.message ||

                    "Failed to load expenses."

                );

            } finally {

                setLoading(false);

            }

        };

        fetchExpenses();

  }, [search]);
    if (loading) {

        return <h2>Loading Expenses...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="admin-expenses">

            <h1>
                Expense Management
            </h1>
            <div className="expense-search">

                <input
                    type="text"
                    placeholder="Search expenses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <p>
                Total Expenses : {expenses.length}
            </p>

            <table className="admin-expense-table">

                <thead>

                    <tr>

                        <th>Employee</th>

                        <th>Title</th>

                        <th>Category</th>

                        <th>Amount</th>

                        <th>Date</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        expenses.map((expense) => (

                            <tr key={expense._id}>

                                <td>

                                    {expense.employee?.fullName}

                                </td>

                                <td>

                                    {expense.title}

                                </td>

                                <td>

                                    {expense.category?.name}

                                </td>

                                <td>

                                    ₹ {expense.amount}

                                </td>

                                <td>

                                    {
                                        new Date(
                                            expense.expenseDate
                                        ).toLocaleDateString()
                                    }

                                </td>

                                <td>

                                    <StatusBadge
                                        status={expense.status}
                                    />

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default AdminExpenses;