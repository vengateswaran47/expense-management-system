import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getAdminExpenses } from "../../services/admin.service";

import StatusBadge from "../../components/StatusBadge";
import { getUsers } from "../../services/user.service";

import "./AdminExpenses.css";

function AdminExpenses() {

    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [employeeId, setEmployeeId] = useState("All");

    const [employees, setEmployees] = useState([]);

    useEffect(() => {

        const fetchExpenses = async () => {

            try {

                const response = await getAdminExpenses(
                search,
                status === "All" ? "" : status,
                employeeId === "All" ? "" : employeeId
            );

                setExpenses(response.data);

            } catch (error) {

                setError(

                    error.response?.data?.message ||

                    "Failed to load expenses."

                );

            } finally {

                setLoading(false);

            }

        };

        fetchExpenses();

}, [search, status, employeeId]);
useEffect(() => {

    const fetchEmployees = async () => {

        try {

            const response = await getUsers();

            const employeeUsers = response.data.filter(
                (user) => user.role === "Employee"
            );

            setEmployees(employeeUsers);

        } catch (error) {

            console.error(
                "Failed to load employees:",
                error
            );

        }

    };

    fetchEmployees();

}, []);
    if (loading) {

        return <h2>Loading Expenses...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="admin-expenses">

            <h1>
                Expense Management
            </h1>
            <div className="expense-filters">

                <div className="expense-search">

                    <input
                        type="text"
                        placeholder="Search expenses..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                <div className="expense-status-filter">

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                    >

                        <option value="All">
                            All Status
                        </option>

                        <option value="Draft">
                            Draft
                        </option>

                        <option value="Submitted">
                            Submitted
                        </option>

                        <option value="Manager Approved">
                            Manager Approved
                        </option>

                        <option value="Manager Rejected">
                            Manager Rejected
                        </option>

                        <option value="Finance Approved">
                            Finance Approved
                        </option>

                        <option value="Finance Rejected">
                            Finance Rejected
                        </option>

                        <option value="Reimbursed">
                            Reimbursed
                        </option>

                    </select>

                </div>
                <div className="expense-employee-filter">

                    <select
                        value={employeeId}
                        onChange={(e) =>
                            setEmployeeId(e.target.value)
                        }
                    >

                        <option value="All">
                            All Employees
                        </option>

                        {
                            employees.map((employee) => (

                                <option
                                    key={employee._id}
                                    value={employee._id}
                                >
                                    {employee.fullName}
                                </option>

                            ))
                        }

                    </select>

                </div>

            </div>

            <p>
                Total Expenses : {expenses.length}
            </p>

            <table className="admin-expense-table">

                <thead>

                    <tr>

                        <th>Employee</th>

                        <th>Title</th>

                        <th>Category</th>

                        <th>Amount</th>

                        <th>Date</th>

                        <th>Status</th>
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

                                    <StatusBadge
                                        status={expense.status}
                                    />

                                </td>
                                <td>

                                    <Link
                                        to={`/admin/expenses/${expense._id}`}
                                        className="view-expense-btn"
                                    >
                                        View Details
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

export default AdminExpenses;