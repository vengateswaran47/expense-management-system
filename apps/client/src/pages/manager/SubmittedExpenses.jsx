import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getSubmittedExpenses } from "../../services/manager.service";

import "./SubmittedExpenses.css";

function SubmittedExpenses() {

    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchExpenses = async () => {

            try {

                const response =
                    await getSubmittedExpenses();

                const submittedOnly =
                    response.data.filter(

                        expense =>

                            expense.status === "Submitted"

                    );

                setExpenses(submittedOnly);

            } catch (error) {

                setError(

                    error.response?.data?.message ||

                    "Failed to load submitted expenses."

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

        <div className="submitted-expenses">

            <h1>

                Submitted Expenses

            </h1>
            {

                expenses.length === 0 && (

                <div className="empty-state">

                <h2>

                No Submitted Expenses

                </h2>

                <p>

                There are currently no expenses waiting for your review.

                </p>

                </div>

                )

                }

            {

                expenses.length > 0 && (

                <table>

                <thead>

                    <tr>

                        <th>Employee</th>
                        <th>Email</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Date</th>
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

                                {

                                new Date(

                                expense.expenseDate

                                ).toLocaleDateString()

                                }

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

                                    Open Receipt

                                    </a>

                                    ) : (

                                    "No Receipt"

                                    )

                                    }

                                    </td>

                                <td>

                                    <Link
                                        to={`/manager/expenses/${expense._id}`}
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

export default SubmittedExpenses;