import { Navigate } from "react-router-dom";

import {
    isAuthenticated,
    getUser,
} from "../utils/auth";

function ProtectedRoute({

    children,

    allowedRoles,

}) {

    if (!isAuthenticated()) {

        return <Navigate to="/login" replace />;

    }

    const user = getUser();

    if (

        allowedRoles &&

        !allowedRoles.includes(user?.role)

    ) {

        switch (user?.role) {

            case "Manager":

                return <Navigate to="/manager" replace />;

            case "Finance":

                return <Navigate to="/finance" replace />;

            case "Admin":

                return <Navigate to="/admin" replace />;

            default:

                return <Navigate to="/" replace />;

        }

    }

    return children;

}

export default ProtectedRoute;