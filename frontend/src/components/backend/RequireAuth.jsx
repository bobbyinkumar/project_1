import React from 'react';
import { Navigate } from 'react-router-dom';

const RequireAuth = ({ children }) => {
    const token = localStorage.getItem('adminToken');
    
    if (!token) {
        // Redirect to admin login if there's no token
        return <Navigate to="/admin/login" replace />;
    }

    return children;
};

export default RequireAuth;
