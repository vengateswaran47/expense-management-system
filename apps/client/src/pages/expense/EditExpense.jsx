import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import ExpenseForm from "../../components/ExpenseForm";

import {

    getExpenseById,

    updateExpense,

} from "../../services/expense.service";

import "./CreateExpense.css";

function EditExpense() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        amount: "",

        expenseDate: "",

        category: "",

        receipt: null,

    });

    useEffect(() => {

        const fetchExpense = async () => {

            try {

                const response =
                    await getExpenseById(id);

                const expense =
                    response.data;
                console.log(response);
                console.log(response.data);

                setFormData({

                    title: expense.title,

                    description:
                        expense.description,

                    amount: expense.amount,

                    expenseDate:
                        expense.expenseDate
                            .split("T")[0],

                    category:
                        expense.category._id,

                    receipt: null,

                });

            } catch (error) {

                alert(
                    "Unable to load expense."
                );

            }

        };

        fetchExpense();

    }, [id]);

    const handleSubmit = async (
        event
    ) => {

        event.preventDefault();

        try {

            setLoading(true);

            await updateExpense(
                id,
                formData
            );

            navigate("/expenses");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed to update expense."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="create-expense-container">

            <h1 className="create-expense-title">

                Edit Expense

            </h1>

            <ExpenseForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
                loading={loading}
            />

        </div>

    );

}

export default EditExpense;