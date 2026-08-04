import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getFinanceExpense } from "../../services/finance.service";

import "./FinanceReviewExpense.css";

function FinanceReviewExpense() {

    const { expenseId } = useParams();

    const [expense, setExpense] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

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

    return (

        <div className="finance-review">

            <h1>Finance Review</h1>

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

            </div>

        </div>

    );

}

export default FinanceReviewExpense;