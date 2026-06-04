import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = ({ handleLogout }) => {
    return (
        <div className="card border-0 shadow admin-sidebar">
            <div className="card-body p-4">
                <h5 className="mb-4 text-secondary font-weight-bold">Control Panel</h5>
                <ul className='list-unstyled sidebar-menu'>
                    <li>
                        <Link to="/admin/dashboard" className="nav-link-sidebar active">
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/services" className="nav-link-sidebar">
                            Services
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/projects" className="nav-link-sidebar">
                            Projects
                        </Link>
                    </li>
                </ul>
                <hr className="my-3 text-muted" />
                <button onClick={handleLogout} className="btn btn-danger w-100 mt-2 d-flex align-items-center justify-content-center">
                    Logout
                </button>
            </div>
        </div>
    )
}

export default Sidebar