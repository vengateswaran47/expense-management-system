import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import {
    getAdminExpenseById,
} from "../../services/admin.service";

import StatusBadge from "../../components/StatusBadge";

import "./AdminExpenseDetails.css";

function AdminExpenseDetails() {

    const { expenseId } = useParams();

    const [expense, setExpense] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchExpense = async () => {

            try {

                const response =
                    await getAdminExpenseById(
                        expenseId
                    );

                setExpense(response.data);

            } catch (error) {

                setError(

                    error.response?.data?.message ||

                    "Failed to load expense."

                );

            } finally {

                setLoading(false);

            }

        };

        fetchExpense();

    }, [expenseId]);

    if (loading) {

        return <h2>Loading Expense...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    const receiptUrl = expense.receipt
        ? `http://localhost:5000/${expense.receipt.replace(/\\/g, "/")}`
        : null;

    return (

        <div className="admin-expense-details">

            <h1>
                Expense Details
            </h1>

            <div className="expense-details-card">

                <div className="expense-details-section">

                    <h2>
                        Expense Information
                    </h2>

                    <p>
                        <strong>Title:</strong>{" "}
                        {expense.title}
                    </p>

                    <p>
                        <strong>Description:</strong>{" "}
                        {expense.description || "N/A"}
                    </p>

                    <p>
                        <strong>Category:</strong>{" "}
                        {expense.category?.name}
                    </p>

                    <p>
                        <strong>Amount:</strong>{" "}
                        ₹ {expense.amount}
                    </p>

                    <p>
                        <strong>Expense Date:</strong>{" "}
                        {
                            new Date(
                                expense.expenseDate
                            ).toLocaleDateString()
                        }
                    </p>

                    <p className="expense-status">

                        <strong>Status:</strong>{" "}

                        <StatusBadge
                            status={expense.status}
                        />

                    </p>

                </div>

                <div className="expense-details-section">

                    <h2>
                        Employee Information
                    </h2>

                    <p>
                        <strong>Name:</strong>{" "}
                        {expense.employee?.fullName}
                    </p>

                    <p>
                        <strong>Email:</strong>{" "}
                        {expense.employee?.email}
                    </p>

                </div>

                <div className="expense-details-section">

                    <h2>
                        Review Information
                    </h2>

                    <p>
                        <strong>Manager Comment:</strong>{" "}
                        {expense.managerComment || "N/A"}
                    </p>

                    <p>
                        <strong>Finance Comment:</strong>{" "}
                        {expense.financeComment || "N/A"}
                    </p>

                </div>

                <div className="expense-details-section">

                    <h2>
                        Receipt
                    </h2>

                    {
                        receiptUrl ? (

                            <div className="receipt-preview">

                                {
                                    /\.(jpg|jpeg|png)$/i.test(
                                        expense.receipt
                                    ) ? (

                                        <img
                                            src={receiptUrl}
                                            alt="Expense Receipt"
                                            className="receipt-image"
                                        />

                                    ) : (

                                        <a
                                            href={receiptUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="receipt-pdf-link"
                                        >
                                            Open Receipt PDF
                                        </a>

                                    )
                                }

                            </div>

                        ) : (

                            <p>
                                No receipt uploaded.
                            </p>

                        )
                    }

                </div>

            </div>

        </div>

    );

}

export default AdminExpenseDetails;