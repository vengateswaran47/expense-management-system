import { useEffect, useState } from "react";

import { getUsers } from "../../services/user.service";

import "./UserManagement.css";

function UserManagement() {

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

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

    if (loading) {

        return <h2>Loading Users...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="user-management">

            <h1>

                User Management

            </h1>

            <p>

                Total Users : {users.length}

            </p>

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

            users.map((user) => (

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

                    <td>{user.role}</td>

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

                        <button>

                            View

                        </button>

                    </td>

                </tr>

            ))

        }

    </tbody>

</table>

        </div>

    );

}

export default UserManagement;