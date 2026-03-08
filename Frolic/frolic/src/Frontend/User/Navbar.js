import React, { useState } from "react";
import "../css/home.css";
// import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Link, Outlet } from "react-router-dom";

function Navbar() {
    const [search, setSearch] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Search performed");
        setSearch("");
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            console.log("Search performed on Enter");
            setSearch("");
        }
    };

    return (
        <>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"></link>
            <nav className="navbar navbar-expand-lg sticky-top"> <div className="container-fluid">

                {/* Brand */}
                <Link className="navbar-brand fw-bold" to="/">
                    <i className="bi bi-fire me-2"></i>
                    FROLIC '26
                </Link>

                {/* Search */}
                <form
                    className="d-flex mx-auto search-form"
                    style={{ maxWidth: "400px" }}
                    onSubmit={handleSubmit}
                >
                    <input
                        className="form-control me-2 search-input"
                        type="search"
                        placeholder="Search events..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />

                    <button
                        className="btn btn-primary-custom search-btn px-4"
                        type="submit"
                    >
                        <i className="bi bi-search"></i>
                    </button>
                </form>

                {/* Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Menu */}
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav align-items-center gap-2">

                        <li className="nav-item">
                            <Link className="nav-link active" to="/dashboard">
                                <i className="bi bi-house-door me-1"></i> Dashboard
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/events">
                                <i className="bi bi-trophy me-1"></i> Events
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/winners">
                                <i className="bi bi-award me-1"></i> Winners
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="btn btn-outline-primary-custom btn-sm" to="/">
                                <i className="bi bi-box-arrow-right me-1"></i> Logout
                            </Link>
                        </li>

                    </ul>
                </div>

            </div>
            </nav>
        </>
    );
}

export default Navbar;
