import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getUserById } from "../../services/user.service";

import "./UserDetails.css";

function UserDetails() {

    const { userId } = useParams();

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchUser = async () => {

            try {

                const response = await getUserById(userId);

                setUser(response.data);

            } catch (err) {

                setError(

                    err.response?.data?.message ||

                    "Failed to load user."

                );

            } finally {

                setLoading(false);

            }

        };

        fetchUser();

    }, [userId]);

    if (loading) {

        return <h2>Loading User...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="user-details">

            <h1>User Details</h1>

            <div className="details-card">

                <div className="profile-section">

                    {

                        user.profileImage ? (

                            <img

                                src={user.profileImage}

                                alt={user.fullName}

                                className="details-image"

                            />

                        ) : (

                            <div className="details-placeholder">

                                {user.fullName.charAt(0).toUpperCase()}

                            </div>

                        )

                    }

                </div>

                <div className="details-content">

                    <p><strong>Full Name:</strong> {user.fullName}</p>

                    <p><strong>Email:</strong> {user.email}</p>

                    <p><strong>Role:</strong> {user.role}</p>

                    <p><strong>Status:</strong> {user.isActive ? "Active" : "Inactive"}</p>

                    <p><strong>Created At:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>

                </div>

            </div>

        </div>

    );

}

export default UserDetails;