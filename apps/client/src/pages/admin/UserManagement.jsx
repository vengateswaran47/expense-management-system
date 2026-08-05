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

            <pre>

                {JSON.stringify(users, null, 2)}

            </pre>

        </div>

    );

}

export default UserManagement;