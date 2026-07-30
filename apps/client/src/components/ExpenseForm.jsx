import { useEffect, useState } from "react";
import { getCategories } from "../services/category.service";
import ReceiptUpload from "./ReceiptUpload";

function ExpenseForm({ formData, setFormData, onSubmit, loading }) {

    const [categories, setCategories] = useState([]);

    useEffect(() => {

        const fetchCategories = async () => {

            try {

                const response = await getCategories();

                setCategories(response.data);

            } catch (error) {

                console.error(error);

            }

        };

        fetchCategories();

    }, []);

    const handleChange = (event) => {

        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });

    };

    return (

        <form
            className="expense-form"
            onSubmit={onSubmit}
        >

            <div>

                <label>Title</label>

                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

            </div>

            <div>

                <label>Description</label>

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Amount</label>

                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="form-group">

                <label>Expense Date</label>

                <input
                    type="date"
                    name="expenseDate"
                    value={formData.expenseDate}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="form-group">

                <label>Category</label>

                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Category
                    </option>

                    {

                        categories.map((category) => (

                            <option
                                key={category._id}
                                value={category._id}
                            >

                                {category.name}

                            </option>

                        ))

                    }

                </select>

            </div>
            <ReceiptUpload
                formData={formData}
                setFormData={setFormData}
            />

            <button
                className="submit-btn"
                type="submit"
                disabled={loading}
            >

                {

                    loading
                        ? "Creating..."
                        : "Create Expense"

                }

            </button>

        </form>

    );

}

export default ExpenseForm;