import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {

    getExpenseForReview,

    approveExpense,

    rejectExpense,

} from "../../services/manager.service";

import { useNavigate } from "react-router-dom";

import "./ReviewExpense.css";

function ReviewExpense() {

    const { expenseId } = useParams();
    const navigate = useNavigate();

    const [loadingAction, setLoadingAction] = useState(false);

    const [expense, setExpense] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchExpense = async () => {

            try {

                const response =
                    await getExpenseForReview(expenseId);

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

        await approveExpense(expenseId);

        alert("Expense Approved Successfully");

        navigate(

                "/manager/expenses",

                {

                    replace: true,

                }

            );

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Approval Failed"

        );

    } finally {

        setLoadingAction(false);

    }

};

const handleReject = async () => {

    try {

        setLoadingAction(true);

        await rejectExpense(expenseId);

        alert("Expense Rejected Successfully");

        navigate("/manager/expenses");

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Rejection Failed"

        );

    } finally {

        setLoadingAction(false);

    }

};
    return (

        <div className="review-expense">

            <h1>Review Expense</h1>

            <div className="review-card">

                <p><strong>Employee:</strong> {expense.employee?.fullName}</p>

                <p><strong>Title:</strong> {expense.title}</p>

                <p><strong>Description:</strong> {expense.description}</p>

                <p><strong>Category:</strong> {expense.category?.name}</p>

                <p><strong>Amount:</strong> ₹ {expense.amount}</p>

                <p><strong>Status:</strong> {expense.status}</p>

                <p>
                    <strong>Date:</strong>{" "}
                    {new Date(expense.expenseDate).toLocaleDateString()}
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

                    expense.status !== "Submitted" && (

                        <p className="status-message">

                            This expense has already been processed.

                        </p>

                    )

                    }
                <div className="action-buttons">

                    <button

                        className="approve-btn"

                        onClick={handleApprove}

                       disabled={
                            loadingAction ||

                            expense.status !== "Submitted"
                        }

                    >

                        Approve

                    </button>

                    <button

                        className="reject-btn"

                        onClick={handleReject}

                        disabled={
                            loadingAction ||

                            expense.status !== "Submitted"
                        }

                    >

                        Reject

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ReviewExpense;