import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    getFinanceExpense,
    approveFinanceExpense,
    rejectFinanceExpense,
    reimburseExpense,
} from "../../services/finance.service";

import "./FinanceReviewExpense.css";

function FinanceReviewExpense() {

    const { expenseId } = useParams();

    const [expense, setExpense] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [loadingAction, setLoadingAction] = useState(false);

    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {

        const fetchExpense = async () => {

            try {

                const response =
                    await getFinanceExpense(expenseId);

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

        return <h2>Loading...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }
    const handleApprove = async () => {

    try {

        setLoadingAction(true);

        const response = await approveFinanceExpense(
            expenseId
        );

        setExpense(response.data);

        setSuccessMessage(

            "Expense approved successfully."

        );

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Approval failed."

        );

    } finally {

        setLoadingAction(false);

    }

};
const handleReject = async () => {

    try {

        setLoadingAction(true);

        const response = await rejectFinanceExpense(
            expenseId
        );

        setExpense(response.data);

        setSuccessMessage(
            "Expense rejected successfully."
        );

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Rejection failed."

        );

    } finally {

        setLoadingAction(false);

    }

};
const handleReimburse = async () => {

    try {

        setLoadingAction(true);

        const response = await reimburseExpense(
            expenseId
        );

        setExpense(response.data);

        setSuccessMessage(
            "Expense marked as reimbursed."
        );

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Reimbursement failed."
        );

    } finally {

        setLoadingAction(false);

    }

};

    return (

        <div className="finance-review">

            <h1>Finance Review</h1>
                        {

            successMessage && (

            <div className="success-box">

            {successMessage}

            </div>

            )

            }

            <div className="review-card">

                <p>

                    <strong>Employee:</strong>

                    {expense.employee?.fullName}

                </p>

                <p>

                    <strong>Email:</strong>

                    {expense.employee?.email}

                </p>

                <p>

                    <strong>Title:</strong>

                    {expense.title}

                </p>

                <p>

                    <strong>Description:</strong>

                    {expense.description}

                </p>

                <p>

                    <strong>Category:</strong>

                    {expense.category?.name}

                </p>

                <p>

                    <strong>Amount:</strong>

                    ₹ {expense.amount}

                </p>

                <p>

                    <strong>Status:</strong>

                    {expense.status}

                </p>
                {

                    expense.status !== "Manager Approved" && (

                    <p className="review-finished">

                    This expense has already been reviewed by Finance.

                    </p>

                    )

                    }

                <p>

                    <strong>Date:</strong>

                    {

                        new Date(
                            expense.expenseDate
                        ).toLocaleDateString()

                    }

                </p>

                {

                    expense.receipt && (

                        <a
                            href={`http://localhost:5000${expense.receipt}`}
                            target="_blank"
                            rel="noreferrer"
                        >

                            View Receipt

                        </a>

                    )

                }
                {

                    expense.status === "Manager Approved" && (

                    <div className="action-buttons">

                        <button
                            className="approve-btn"
                            onClick={handleApprove}
                            disabled={loadingAction}
                        >
                            Approve
                        </button>

                        <button
                            className="reject-btn"
                            onClick={handleReject}
                            disabled={loadingAction}
                        >
                            Reject
                        </button>

                    </div>

                    )

                    }
                    {
                        expense.status === "Finance Approved" && (

                            <div className="action-buttons">

                                <button
                                    className="reimburse-btn"
                                    onClick={handleReimburse}
                                    disabled={loadingAction}
                                >

                                    Mark as Reimbursed

                                </button>

                            </div>

                        )
                    }

            </div>

        </div>

    );

}

export default FinanceReviewExpense;