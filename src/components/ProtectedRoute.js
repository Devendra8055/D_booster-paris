import { Navigate } from "react-router-dom";

function ProtectedRoute({
    children,
}) {
    const user =
        localStorage.getItem("user");

    const adminEmail =
        "devendratoongar@gmail.com";

    // NO LOGIN
    if (!user) {
        return <Navigate to="/login" />;
    }

    // NOT ADMIN
    if (user !== adminEmail) {
        return <Navigate to="/" />;
    }

    return children;
}

export default ProtectedRoute;