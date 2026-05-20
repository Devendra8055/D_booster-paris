import {
    Link,
} from "react-router-dom";

import {
    useContext,
    useState,
} from "react";

import {
    CartContext,
} from "../context/CartContext";

function Navbar() {
    const user =
        localStorage.getItem(
            "user"
        );

    const adminEmail =
        "devendratoongar@gmail.com";

    const { totalItems } =
        useContext(CartContext);

    const [menuOpen, setMenuOpen] =
        useState(false);

    const handleLogout = () => {
        localStorage.removeItem(
            "user"
        );

        alert(
            "Logged Out Successfully"
        );

        window.location.href =
            "/";
    };

    return (
        <nav
            style={{
                backgroundColor:
                    "#111827",
                padding:
                    "15px 20px",
            }}
        >
            {/* TOP */}
            <div
                style={{
                    display: "flex",
                    justifyContent:
                        "space-between",
                    alignItems: "center",
                }}
            >
                {/* LOGO */}
                <Link
                    to="/"
                    style={{
                        color: "white",
                        textDecoration:
                            "none",
                        fontSize: "28px",
                        fontWeight: "bold",
                    }}
                >
                    Booster Paris 🌱
                </Link>

                {/* MOBILE MENU */}
                <button
                    onClick={() =>
                        setMenuOpen(
                            !menuOpen
                        )
                    }
                    style={{
                        background: "none",
                        border: "none",
                        color: "white",
                        fontSize: "28px",
                        cursor: "pointer",
                        display: "block",
                    }}
                >
                    ☰
                </button>
            </div>

            {/* LINKS */}
            <div
                style={{
                    display: menuOpen
                        ? "flex"
                        : "none",
                    flexDirection:
                        "column",
                    gap: "15px",
                    marginTop: "20px",
                }}
            >
                {/* HOME */}
                <Link
                    to="/"
                    style={navLink}
                >
                    Home
                </Link>

                {/* CUSTOMER */}
                {user &&
                    user !==
                    adminEmail && (
                        <>
                            <Link
                                to="/cart"
                                style={navLink}
                            >
                                Cart (
                                {
                                    totalItems
                                }
                                )
                            </Link>

                            <Link
                                to="/my-orders"
                                style={navLink}
                            >
                                My Orders
                            </Link>
                        </>
                    )}

                {/* ADMIN */}
                {user ===
                    adminEmail && (
                        <>
                            <Link
                                to="/admin"
                                style={navLink}
                            >
                                Admin
                            </Link>

                            <Link
                                to="/orders"
                                style={navLink}
                            >
                                Orders
                            </Link>
                        </>
                    )}

                {/* NOT LOGGED */}
                {!user && (
                    <>
                        <Link
                            to="/login"
                            style={navLink}
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            style={navLink}
                        >
                            Register
                        </Link>

                        <Link
                            to="/admin-login"
                            style={navLink}
                        >
                            Admin Login
                        </Link>
                    </>
                )}

                {/* LOGOUT */}
                {user && (
                    <button
                        onClick={
                            handleLogout
                        }
                        style={{
                            backgroundColor:
                                "#ef4444",
                            color: "white",
                            border: "none",
                            padding:
                                "12px",
                            borderRadius:
                                "8px",
                            cursor:
                                "pointer",
                            fontWeight:
                                "bold",
                        }}
                    >
                        Logout
                    </button>
                )}
            </div>
        </nav>
    );
}

const navLink = {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "500",
};

export default Navbar;