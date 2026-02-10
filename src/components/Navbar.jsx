import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <span className="logo-icon">Target</span>
                ProjectTracker
            </div>

            <div className="navbar-search">
                <input type="text" placeholder="Search tasks..." />
            </div>

            <div className="navbar-actions">
                <button className="btn btn-icon">
                    🔔
                </button>
                <div className="user-profile">
                    <div className="avatar">JD</div>
                    <span className="username">John Doe</span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
