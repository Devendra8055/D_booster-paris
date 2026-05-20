import {
    useState,
} from "react";

import {
    signInWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../firebase";

function AdminLoginPage() {
    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const adminEmail =
        "devendratoongar@gmail.com";

    const handleAdminLogin =
        async (e) => {
            e.preventDefault();

            // ADMIN EMAIL CHECK
            if (email !== adminEmail) {
                alert(
                    "You are not authorized as admin ❌"
                );

                return;
            }

            try {
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

                localStorage.setItem(
                    "user",
                    email
                );

                alert(
                    "Admin Login Successful 👑"
                );

                window.location.href =
                    "/admin";
            } catch (error) {
                alert(error.message);
            }
        };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#111827",
            }}
        >
            <form
                onSubmit={
                    handleAdminLogin
                }
                style={{
                    backgroundColor: "white",
                    padding: "40px",
                    borderRadius: "12px",
                    width: "400px",
                    boxShadow:
                        "0 4px 10px rgba(0,0,0,0.3)",
                }}
            >
                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "30px",
                        color: "#111827",
                    }}
                >
                    Admin Login 👑
                </h1>

                <input
                    type="email"
                    placeholder="Admin Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(
                            e.target.value
                        )
                    }
                    style={inputStyle}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }
                    style={inputStyle}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "14px",
                        backgroundColor:
                            "#111827",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "16px",
                        cursor: "pointer",
                    }}
                >
                    Login As Admin
                </button>
            </form>
        </div>
    );
}

const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
};

export default AdminLoginPage;