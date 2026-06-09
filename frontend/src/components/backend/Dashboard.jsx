import React, { useEffect, useState } from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Sidebar from '../common/Sidebar'
import { API_ENDPOINTS } from '../../config/api'

const Dashboard = () => {
    const navigate = useNavigate();
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            const token = localStorage.getItem('adminToken');
            if (!token) {
                navigate('/admin/login');
                return;
            }

            try {
                const response = await fetch(API_ENDPOINTS.DASHBOARD, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (response.status === 401) {
                    // Token expired or invalid
                    localStorage.removeItem('adminToken');
                    localStorage.removeItem('adminUser');
                    toast.error("Session expired, please login again");
                    navigate('/admin/login');
                    return;
                }

                const result = await response.json();
                if (response.ok && result.status) {
                    setDashboardData(result);
                } else {
                    toast.error(result.message || "Failed to load dashboard data");
                }
            } catch (error) {
                console.error("Dashboard error:", error);
                toast.error("Could not connect to backend server");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [navigate]);

    const handleLogout = async () => {
        const token = localStorage.getItem('adminToken');
        try {
            if (token) {
                await fetch(API_ENDPOINTS.LOGOUT, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                });
            }
        } catch (error) {
            console.error("Logout API error:", error);
        } finally {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            toast.success("Logged out successfully");
            navigate('/admin/login');
        }
    };

    return (
        <>
            <Header />
            <main className="py-5 bg-light">
                <div className='container'>
                    <div className="row">
                                                <div className="col-md-3">
                                                    <Sidebar handleLogout={handleLogout} />
                                                </div>
                        <div className="col-md-9 dashboard">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="card border-0 shadow">
                                        <div className="card-body p-5">
                                            {loading ? (
                                                <div className="d-flex justify-content-center align-items-center py-5">
                                                    <div className="spinner-border text-primary" role="status">
                                                        <span className="visually-hidden">Loading...</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <h2 className="mb-4 text-primary">Dashboard Overview</h2>
                                                    <h4 className="text-secondary mb-3">
                                                        {dashboardData?.message || "Welcome to Dashboard"}
                                                    </h4>
                                                    <p className="lead text-muted">
                                                        You are authenticated and have access to the administrative control panel.
                                                    </p>
                                                    <div className="row mt-4">
                                                        <div className="col-md-4 mb-3">
                                                            <div className="card border-0 bg-primary text-white shadow-sm h-100">
                                                                <div className="card-body p-4">
                                                                    <h5>Services</h5>
                                                                    <p className="display-6 font-weight-bold mb-0">Active</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-md-4 mb-3">
                                                            <div className="card border-0 bg-success text-white shadow-sm h-100">
                                                                <div className="card-body p-4">
                                                                    <h5>Projects</h5>
                                                                    <p className="display-6 font-weight-bold mb-0">Manage</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="col-md-4 mb-3">
                                                            <div className="card border-0 bg-warning text-dark shadow-sm h-100">
                                                                <div className="card-body p-4">
                                                                    <h5>System</h5>
                                                                    <p className="display-6 font-weight-bold mb-0">Online</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Dashboard