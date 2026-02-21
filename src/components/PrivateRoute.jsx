import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children, role }) => {
    const { user, loading, isAuthenticated } = useContext(AuthContext);

    console.log("PrivateRoute Check:", { isAuthenticated, loading, userRole: user?.role, requiredRole: role });

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        console.warn(`Role mismatch! User: ${user.role}, Required: ${role}`);

        // Prevent infinite redirects
        if (user.role === 'hospital') {
            // If we are already on hospital dashboard (or trying to go there), don't redirect again?
            // Actually, if we are here, it means requiredRole != 'hospital'.
            // So we are likely on /dashboard (required='user').
            // Redirecting to /hospital-dashboard is correct.
            return <Navigate to="/hospital-dashboard" replace />;
        } else if (user.role === 'user') {
            return <Navigate to="/dashboard" replace />;
        } else {
            // Fallback for unknown roles (e.g. if role is missing in Firestore)
            // Maybe send them to a generic 'unauthorized' or 'select role' page?
            // For now, let's just log and maybe return children to see what happens?
            // No, better to be safe.
            return <div className="p-8 text-center text-red-500">
                Access Denied. Your account role ({user.role || 'undefined'}) does not match the required role ({role}).
                <br />
                <button onClick={() => window.location.href = '/login'} className="mt-4 underline">Go to Login</button>
            </div>;
        }
    }

    return children;
};

export default PrivateRoute;
