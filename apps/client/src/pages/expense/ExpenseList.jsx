import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getExpenses } from "../../services/expense.service";

import StatusBadge from "../../components/StatusBadge";
import SearchBar from "../../components/SearchBar";
import FilterBar from "../../components/FilterBar";
import Pagination from "../../components/Pagination";
import SortBar from "../../components/SortBar";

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
const [pagination, setPagination] = useState(null);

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

                                        expense.receipt
                                        ? "Available"
                                        : "No Receipt"

                                    }

                                </td>
                                 <td>

                                    <Link to={`/expenses/edit/${expense._id}`}>

                                        <button>

                                            Edit

                                        </button>

                                    </Link>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default ExpenseList;