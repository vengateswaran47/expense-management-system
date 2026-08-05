import { useEffect, useState } from "react";
import {
    getProfile,
    updateProfile,
    changePassword,
    uploadProfileImage,
} from "../../services/auth.service";

import "./Profile.css";

function Profile() {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [

    passwordData,

    setPasswordData

] = useState({

    currentPassword: "",

    newPassword: "",

    confirmPassword: "",

});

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
    const handleImageUpload =
            async (event) => {

                const formData =
                    new FormData();

                formData.append(

                    "profileImage",

                    event.target.files[0]

                );

                const response =
                    await uploadProfileImage(
                        formData
                    );

                setProfile(response.data);

            };

    return (

        <div className="profile-container">

            <div className="profile-card">

                <div className="profile-avatar">

                    {

                        profile.profileImage ?

                        <img
                            src={`http://localhost:5000/${profile.profileImage}`}
                            alt="Profile"
                            className="avatar-image"
                        />

                        :

                        "👤"

                    }

                </div>

                <input

                    type="file"

                    accept="image/*"

                    onChange={handleImageUpload}

                />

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
                <hr />

                    <h3>Change Password</h3>

                    <input
                        type="password"
                        placeholder="Current Password"
                        value={passwordData.currentPassword}
                        onChange={(e)=>

                            setPasswordData({

                                ...passwordData,

                                currentPassword:e.target.value

                            })

                        }
                    />

                    <input
                        type="password"
                        placeholder="New Password"
                        value={passwordData.newPassword}
                        onChange={(e)=>

                            setPasswordData({

                                ...passwordData,

                                newPassword:e.target.value

                            })

                        }
                    />

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={passwordData.confirmPassword}
                        onChange={(e)=>

                            setPasswordData({

                                ...passwordData,

                                confirmPassword:e.target.value

                            })

                        }
                    />

                    <button

                    onClick={async()=>{

                        await changePassword(

                            passwordData

                        );

                        alert(

                            "Password changed successfully"

                        );

                        setPasswordData({

                            currentPassword:"",

                            newPassword:"",

                            confirmPassword:"",

                        });

                    }}

                    >

                    Change Password

                    </button>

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