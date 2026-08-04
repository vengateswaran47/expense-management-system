import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getManagerApprovedExpenses } from "../../services/finance.service";

import "./FinanceExpenseList.css";

function FinanceExpenseList() {

    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchExpenses = async () => {

            try {

                const response =
                    await getManagerApprovedExpenses();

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

    }, []);

    if (loading) {

        return <h2>Loading...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="finance-expenses">

            <h1>Manager Approved Expenses</h1>

            {
                expenses.length === 0 ? (

                    <div className="empty-state">

                        <h3>No Expenses Found</h3>

                        <p>
                            There are no expenses waiting for finance review.
                        </p>

                    </div>

                ) : (

                    <table>

                        <thead>

                            <tr>

                                <th>Employee</th>
                                <th>Email</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Receipt</th>
                                <th>Action</th>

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
                                            {expense.employee?.email}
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
                                            {expense.status}
                                        </td>

                                        <td>

                                            {
                                                expense.receipt ? (

                                                    <a
                                                        href={`http://localhost:5000${expense.receipt}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        View
                                                    </a>

                                                ) : (

                                                    "No Receipt"

                                                )
                                            }

                                        </td>

                                        <td>

                                            <Link
                                                to={`/finance/expenses/${expense._id}`}
                                            >

                                                <button>

                                                    Review

                                                </button>

                                            </Link>

                                        </td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

                )
            }

        </div>

    );

}

export default FinanceExpenseList;