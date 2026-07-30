import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ExpenseForm from "../../components/ExpenseForm";

import { createExpense } from "../../services/expense.service";
import "./CreateExpense.css";

function CreateExpense() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        amount: "",

        expenseDate: "",

        category: "",

    });

    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            setLoading(true);

            await createExpense(formData);

            navigate("/expenses");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed to create expense."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="create-expense-container">

            <h1 className="create-expense-title">

                Create Expense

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

export default CreateExpense;