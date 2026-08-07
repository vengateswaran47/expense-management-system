import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getUsers,
    activateUser,
    deactivateUser,
    updateUserRole,
    createUser,
    resetUserPassword,
} from "../../services/user.service";

import "./UserManagement.css";

function UserManagement() {

    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const USERS_PER_PAGE = 5;

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [creatingUser, setCreatingUser] = useState(false);
    const [showResetPasswordForm, setShowResetPasswordForm] = useState(false);

    const [selectedUserId, setSelectedUserId] = useState("");

    const [newPassword, setNewPassword] = useState("");

const [newUser, setNewUser] = useState({

    fullName: "",

    email: "",

    password: "",

    role: "Employee",

});
    const currentUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

    useEffect(() => {

        const fetchUsers = async () => {

            try {

                const response = await getUsers();

                setUsers(response.data);

            } catch (err) {

                setError(

                    err.response?.data?.message ||

                    "Failed to load users."

                );

            } finally {

                setLoading(false);

            }

        };

        fetchUsers();

    }, []);
    const filteredUsers = users.filter((user) => {

    const keyword = searchTerm.trim().toLowerCase();

    const matchesSearch =

        keyword === "" ||

        user.fullName.toLowerCase().includes(keyword) ||

        user.email.toLowerCase().includes(keyword);

    const matchesRole =

        roleFilter === "All" ||

        user.role === roleFilter;

    const matchesStatus =

        statusFilter === "All" ||

        (statusFilter === "Active" && user.isActive) ||

        (statusFilter === "Inactive" && !user.isActive);

    return (

        matchesSearch &&

        matchesRole &&

        matchesStatus

    );

});
const totalPages = Math.ceil(

    filteredUsers.length / USERS_PER_PAGE

);

const startIndex =

    (currentPage - 1) * USERS_PER_PAGE;

const paginatedUsers = filteredUsers.slice(

    startIndex,

    startIndex + USERS_PER_PAGE

);
const handleActivate = async (userId) => {

    try {

        await activateUser(userId);

        const response = await getUsers();

        setUsers(response.data);

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to activate user."

        );

    }

};
const handleDeactivate = async (userId) => {

    try {

        await deactivateUser(userId);

        const response = await getUsers();

        setUsers(response.data);

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to deactivate user."

        );

    }

};
const handleRoleChange = async (userId, role) => {

    try {

        await updateUserRole(

            userId,

            role

        );

        const response = await getUsers();

        setUsers(response.data);

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to update role."

        );

    }

};
const handleCreateUser = async () => {

    try {

        setCreatingUser(true);

        await createUser(newUser);

        alert("User created successfully.");

        const response = await getUsers();

        setUsers(response.data);

        setNewUser({

            fullName: "",

            email: "",

            password: "",

            role: "Employee",

        });

        setShowCreateForm(false);

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to create user."

        );

    } finally {

        setCreatingUser(false);

    }

};
const openResetPasswordForm = (userId) => {

    console.log("Clicked", userId);

    setSelectedUserId(userId);

    setNewPassword("");

    setShowResetPasswordForm(true);

};
const closeResetPasswordForm = () => {

    setSelectedUserId("");

    setNewPassword("");

    setShowResetPasswordForm(false);

};
const handleResetPassword = async () => {

    if (!newPassword.trim()) {

        alert("Password is required.");

        return;

    }

    if (newPassword.length < 6) {

        alert("Password must be at least 6 characters.");

        return;

    }

    try {

        await resetUserPassword(

            selectedUserId,

            newPassword

        );

        alert("Password reset successfully.");

        closeResetPasswordForm();

    } catch (error) {

        alert(

            error.response?.data?.message ||

            "Failed to reset password."

        );

    }

};
if (loading) {
    return <h2>Loading Users...</h2>;
}

if (error) {
    return <h2>{error}</h2>;
}
console.log(
    "showResetPasswordForm =",
    showResetPasswordForm
);
    return (

        <div className="user-management">

            <h1>

                User Management

            </h1>
            <div className="filter-container">

                <input

                    type="text"

                    placeholder="Search by name or email..."

                    value={searchTerm}

                    onChange={(e) => {

                        setSearchTerm(e.target.value);

                        setCurrentPage(1);

                    }}

                />

                <select

                    value={roleFilter}

                    onChange={(e) => {

                        setRoleFilter(e.target.value);

                        setCurrentPage(1);

                    }}

                >

                    <option value="All">

                        All Roles

                    </option>

                    <option value="Employee">

                        Employee

                    </option>

                    <option value="Manager">

                        Manager

                    </option>

                    <option value="Finance">

                        Finance

                    </option>

                    <option value="Admin">

                        Admin

                    </option>

                </select>

                <select

                    value={statusFilter}

                    onChange={(e) => {

                        setStatusFilter(e.target.value);

                        setCurrentPage(1);

                    }}

                >

                    <option value="All">

                        All Status

                    </option>

                    <option value="Active">

                        Active

                    </option>

                    <option value="Inactive">

                        Inactive

                    </option>

                </select>

            </div>

            <p>

                Total Users : {users.length}

            </p>
            <div className="user-management-header">

                <button

                    className="add-user-btn"

                    onClick={() =>

                        setShowCreateForm(true)

                    }

                >

                    + Add User

                </button>

            </div>
            {

                    showCreateForm && (

                        <div className="create-user-form">

                            <h2>

                                Create User

                            </h2>

                            <input

                                type="text"

                                placeholder="Full Name"

                                value={newUser.fullName}

                                onChange={(e) =>

                                    setNewUser({

                                        ...newUser,

                                        fullName: e.target.value,

                                    })

                                }

                            />

                            <input

                                type="email"

                                placeholder="Email"

                                value={newUser.email}

                                onChange={(e) =>

                                    setNewUser({

                                        ...newUser,

                                        email: e.target.value,

                                    })

                                }

                            />

                            <input

                                type="password"

                                placeholder="Password"

                                value={newUser.password}

                                onChange={(e) =>

                                    setNewUser({

                                        ...newUser,

                                        password: e.target.value,

                                    })

                                }

                            />

                            <select

                                value={newUser.role}

                                onChange={(e) =>

                                    setNewUser({

                                        ...newUser,

                                        role: e.target.value,

                                    })

                                }

                            >

                                <option value="Employee">

                                    Employee

                                </option>

                                <option value="Manager">

                                    Manager

                                </option>

                                <option value="Finance">

                                    Finance

                                </option>

                                <option value="Admin">

                                    Admin

                                </option>

                            </select>

                            <div className="create-user-buttons">

                                <button

                                    type="button"

                                    onClick={handleCreateUser}

                                    disabled={creatingUser}

                                >

                                    {

                                        creatingUser

                                            ? "Creating..."

                                            : "Create User"

                                    }

                                </button>
                                <button

                                    type="button"

                                    disabled={creatingUser}

                                    onClick={() =>

                                        setShowCreateForm(false)

                                    }

                                >

                                    Cancel

                                </button>

                            </div>

                        </div>

                    )

                }

            <table className="users-table">

    <thead>

        <tr>

            <th>Profile</th>

            <th>Full Name</th>

            <th>Email</th>

            <th>Role</th>

            <th>Status</th>

            <th>Created At</th>

            <th>Actions</th>

        </tr>

    </thead>

    <tbody>

        {

            paginatedUsers.map((user) => (

                <tr key={user._id}>

                    <td>

                        {

                            user.profileImage ? (

                                <img

                                    src={user.profileImage}

                                    alt={user.fullName}

                                    className="profile-image"

                                />

                            ) : (

                                <div className="profile-placeholder">

                                    {user.fullName.charAt(0).toUpperCase()}

                                </div>

                            )

                        }

                    </td>

                    <td>{user.fullName}</td>

                    <td>{user.email}</td>

<td>

    {

        currentUser.id === user._id ? (

            <span className="current-admin-role">

                {user.role}

            </span>

        ) : (

            <select

                value={user.role}

                onChange={(e) =>

                    handleRoleChange(
                        user._id,
                        e.target.value
                    )

                }

            >

                <option value="Employee">

                    Employee

                </option>

                <option value="Manager">

                    Manager

                </option>

                <option value="Finance">

                    Finance

                </option>

                <option value="Admin">

                    Admin

                </option>

            </select>

        )

    }

</td>

                    <td>

                        {

                            user.isActive

                                ? "Active"

                                : "Inactive"

                        }

                    </td>

                    <td>

                        {

                            new Date(user.createdAt)

                                .toLocaleDateString()

                        }

                    </td>
<td>

    <div className="action-buttons">

        <Link to={`/admin/users/${user._id}`}>

            <button>

                View

            </button>
            

        </Link>
        <button

            type="button"

            onClick={() => openResetPasswordForm(user._id)}

        >

            Reset Password

        </button>

        {

            currentUser.id!== user._id && (

                user.isActive ? (

                    <button

                        className="deactivate-btn"

                        onClick={() =>
                            handleDeactivate(user._id)
                        }

                    >

                        Deactivate

                    </button>

                ) : (

                    <button

                        className="activate-btn"

                        onClick={() =>
                            handleActivate(user._id)
                        }

                    >

                        Activate

                    </button>

                )

            )

        }

    </div>

</td>

                </tr>

            ))

        }

    </tbody>

</table>
<div className="pagination">

    <button

        disabled={currentPage === 1}

        onClick={() =>

            setCurrentPage(currentPage - 1)

        }

    >

        Previous

    </button>

    {

        Array.from(

            {

                length: totalPages,

            },

            (_, index) => (

                <button

                    key={index}

                    className={

                        currentPage === index + 1

                            ? "active-page"

                            : ""

                    }

                    onClick={() =>

                        setCurrentPage(index + 1)

                    }

                >

                    {index + 1}

                </button>

            )

        )

    }

    <button

        disabled={

            currentPage === totalPages ||

            totalPages === 0

        }

        onClick={() =>

            setCurrentPage(currentPage + 1)

        }

    >

        Next

    </button>

</div>
                {
                    showResetPasswordForm && (

                        <div className="create-user-form">

                            <h2>

                                Reset Password

                            </h2>

                            <input

                                type="password"

                                placeholder="New Password"

                                value={newPassword}

                                onChange={(e) =>

                                    setNewPassword(e.target.value)

                                }

                            />

                            <div className="form-buttons">

                                <button

                                    type="button"

                                    onClick={handleResetPassword}

                                >

                                    Reset Password

                                </button>

                                <button

                                    type="button"

                                    onClick={closeResetPasswordForm}

                                >

                                    Cancel

                                </button>

                            </div>

                        </div>

                    )
                }

        </div>

    );

}

export default UserManagement;