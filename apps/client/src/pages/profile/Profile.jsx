import { useEffect, useState } from "react";
import {
    getProfile,
    updateProfile,
} from "../../services/auth.service";

import "./Profile.css";

function Profile() {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const response = await getProfile();

                setProfile(response.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }

        };

        fetchProfile();

    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (!profile) {
        return <h2>Profile not found.</h2>;
    }

    return (

        <div className="profile-container">

            <div className="profile-card">

                <div className="profile-avatar">
                    👤
                </div>

                {
                    editing ?

                        <input
                            value={profile.fullName}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    fullName: e.target.value,
                                })
                            }
                        />

                        :

                        <h2>{profile.fullName}</h2>
                }

                <p>{profile.email}</p>

                <div className="profile-info">

                    <p>
                        <strong>Role:</strong> {profile.role}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        {
                            profile.isActive
                                ? "Active"
                                : "Inactive"
                        }
                    </p>

                    <p>
                        <strong>Member Since:</strong>{" "}
                        {
                            new Date(
                                profile.createdAt
                            ).toLocaleDateString()
                        }
                    </p>

                </div>

                {
                    editing ?

                        <button
                            onClick={async () => {

                                try {

                                    const response = await updateProfile({
                                        fullName: profile.fullName,
                                    });

                                    setProfile(response.data);

                                    setEditing(false);

                                } catch (error) {

                                    console.error(error);

                                }

                            }}
                        >
                            Save
                        </button>

                        :

                        <button
                            onClick={() => setEditing(true)}
                        >
                            Edit Profile
                        </button>
                }

            </div>

        </div>

    );

}

export default Profile;