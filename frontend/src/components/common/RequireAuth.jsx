import React from 'react'
import { AuthContext } from '../backend/context/Auth'
import { Navigate } from 'react-router-dom'

const RequireAuth = ({children}) => {

    const token = localStorage.getItem('adminToken');
    const user = JSON.parse(localStorage.getItem('adminUser'));

    if (!token) {
        // Redirect to admin login if there's no token
        return <Navigate to="/admin/login" replace />;
    }


  return children;
}

export default RequireAuth