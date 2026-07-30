import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getExpenses,
    deleteExpense,
    submitExpense,
} from "../../services/expense.service";

import StatusBadge from "../../components/StatusBadge";
import SearchBar from "../../components/SearchBar";
import FilterBar from "../../components/FilterBar";
import Pagination from "../../components/Pagination";
import SortBar from "../../components/SortBar";
import ConfirmDialog from "../../components/ConfirmDialog";

import "./ExpenseList.css";

function ExpenseList() {

    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [filters, setFilters] = useState({
    search: "",
    status: "",
    category: "",
    startDate: "",
    endDate: "",
    page: 1,
    sortBy: "createdAt",
    order: "desc",
});
const [selectedExpenseId, setSelectedExpenseId] = useState(null);

const [deleteLoading, setDeleteLoading] = useState(false);

const [dialogOpen, setDialogOpen] = useState(false);
const [pagination, setPagination] = useState(null);
const [submitLoading, setSubmitLoading] = useState(null);

    useEffect(() => {

    const fetchExpenses = async () => {

        try {

            setLoading(true);

            const response = await getExpenses(filters);

            setExpenses(response.data.expenses);

            setPagination(
                response.data.pagination
            );

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Failed to load expenses."
            );

        } finally {

            setLoading(false);

        }

    };

    fetchExpenses();

}, [filters]);

const handleDelete = async () => {

    try {

        setDeleteLoading(true);

        await deleteExpense(selectedExpenseId);

        setExpenses((previousExpenses) =>
            previousExpenses.filter(
                (expense) =>
                    expense._id !== selectedExpenseId
            )
        );

        setDialogOpen(false);

        setSelectedExpenseId(null);

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to delete expense."

        );

    } finally {

        setDeleteLoading(false);

    }

};
const handleSubmitExpense = async (expenseId) => {

    try {

        setSubmitLoading(expenseId);

        await submitExpense(expenseId);

        setExpenses((previousExpenses) =>

            previousExpenses.map((expense) =>

                expense._id === expenseId

                    ? {

                        ...expense,

                        status: "Submitted",

                    }

                    : expense

            )

        );

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to submit expense."

        );

    } finally {

        setSubmitLoading(null);

    }

};
    if (loading) {

        return <h2>Loading...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="expense-container">

            <h1>My Expenses</h1>
            <SearchBar
                onSearch={(value) =>
                    setFilters({
                        ...filters,
                        search: value,
                        page: 1,
                    })
                }
            />
            <Link to="/expenses/create">

                <button>

                    Create Expense

                </button>

            </Link>
           <FilterBar
                filters={filters}
                onFilterChange={(newFilters) =>
                    setFilters({
                        ...newFilters,
                        page: 1,
                    })
                }
            />
            <SortBar
                filters={filters}
                onSortChange={setFilters}
            />
            <Pagination
                pagination={pagination}
                onPageChange={(page) =>
                    setFilters({
                        ...filters,
                        page,
                    })
                }
            />
            <table>

                <thead>

                    <tr>

                        <th>Title</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Receipt</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        expenses.map((expense) => (

                            <tr key={expense._id}>

                                <td>{expense.title}</td>

                                <td>{expense.category?.name}</td>

                                <td>₹ {expense.amount}</td>

                                <td>
                                    {new Date(
                                        expense.expenseDate
                                    ).toLocaleDateString()}
                                </td>

                                <td>

                                    <StatusBadge
                                        status={expense.status}
                                    />

                                </td>

                                <td>

                                        {

                                            expense.receipt ? (

                                                <a

                                                    href={`http://localhost:5000/${expense.receipt}`}

                                                    target="_blank"

                                                    rel="noopener noreferrer"

                                                    className="receipt-link"

                                                >

                                                    View Receipt

                                                </a>

                                            ) : (

                                                "No Receipt"

                                            )

                                        }

                                    </td>
                                 <td>

                                        <div className="actions">

                                            {

                                                expense.status === "Draft" && (

                                                    <>

                                                        <Link
                                                            to={`/expenses/edit/${expense._id}`}
                                                        >

                                                            <button className="edit-btn">

                                                                Edit

                                                            </button>

                                                        </Link>

                                                        <button

                                                            className="delete-btn"

                                                            onClick={() => {

                                                                setSelectedExpenseId(expense._id);

                                                                setDialogOpen(true);

                                                            }}

                                                        >

                                                            Delete

                                                        </button>

                                                        <button

                                                            className="submit-btn"

                                                            disabled={submitLoading === expense._id}

                                                            onClick={() =>

                                                                handleSubmitExpense(expense._id)

                                                            }

                                                        >

                                                            {

                                                                submitLoading === expense._id

                                                                    ? "Submitting..."

                                                                    : "Submit"

                                                            }

                                                        </button>

                                                    </>

                                                )

                                            }

                                        </div>

                                    </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>
            <ConfirmDialog

                        open={dialogOpen}

                        title="Delete Expense"

                        message="Are you sure you want to delete this expense?"

                        loading={deleteLoading}

                        onConfirm={handleDelete}

                        onCancel={() => {

                            setDialogOpen(false);

                            setSelectedExpenseId(null);

                        }}

                    />

        </div>

    );

}

export default ExpenseList;