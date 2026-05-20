import {
    useEffect,
    useState,
} from "react";

import {
    collection,
    getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

function MyOrdersPage() {
    const [orders, setOrders] =
        useState([]);

    const currentUser =
        localStorage.getItem(
            "user"
        );

    const fetchOrders =
        async () => {
            try {
                const ordersCollection =
                    collection(
                        db,
                        "orders"
                    );

                const data =
                    await getDocs(
                        ordersCollection
                    );

                const fetchedOrders =
                    data.docs
                        .map((doc) => ({
                            ...doc.data(),
                            id: doc.id,
                        }))
                        .filter(
                            (order) =>
                                order.customer
                                    ?.email ===
                                currentUser
                        );

                setOrders(fetchedOrders);
            } catch (error) {
                console.log(error);
            }
        };

    useEffect(() => {
        fetchOrders();

        // eslint-disable-next-line
    }, []);

    return (
        <div
            style={{
                padding: "40px",
                backgroundColor:
                    "#f3f4f6",
                minHeight: "100vh",
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "40px",
                }}
            >
                My Orders 📦
            </h1>

            {orders.length === 0 ? (
                <h2
                    style={{
                        textAlign: "center",
                        color: "gray",
                    }}
                >
                    No Orders Found
                </h2>
            ) : (
                <div
                    style={{
                        display: "flex",
                        flexDirection:
                            "column",
                        gap: "30px",
                    }}
                >
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            style={{
                                backgroundColor:
                                    "white",
                                padding: "30px",
                                borderRadius:
                                    "12px",
                                boxShadow:
                                    "0 4px 10px rgba(0,0,0,0.1)",
                            }}
                        >
                            {/* ORDER INFO */}
                            <h2>
                                Order Details
                            </h2>

                            <p>
                                <strong>
                                    Order Date:
                                </strong>{" "}
                                {
                                    order.orderDate
                                }
                            </p>

                            <p>
                                <strong>
                                    Payment:
                                </strong>{" "}
                                {
                                    order.customer
                                        ?.payment
                                }
                            </p>

                            <p>
                                <strong>
                                    Customer Email:
                                </strong>{" "}
                                {
                                    order.customer
                                        ?.email
                                }
                            </p>

                            {/* STATUS */}
                            <p
                                style={{
                                    marginTop:
                                        "15px",
                                    fontWeight:
                                        "bold",
                                    fontSize:
                                        "18px",
                                    color:
                                        order.status ===
                                            "Delivered"
                                            ? "green"
                                            : order.status ===
                                                "Cancelled"
                                                ? "red"
                                                : "#f59e0b",
                                }}
                            >
                                Status:
                                {" "}
                                {order.status}
                            </p>

                            {/* PRODUCTS */}
                            <h2
                                style={{
                                    marginTop:
                                        "25px",
                                    marginBottom:
                                        "20px",
                                }}
                            >
                                Ordered Products
                            </h2>

                            {order.items.map(
                                (item) => (
                                    <div
                                        key={item.id}
                                        style={{
                                            display:
                                                "flex",
                                            alignItems:
                                                "center",
                                            gap: "20px",
                                            marginBottom:
                                                "20px",
                                            borderBottom:
                                                "1px solid #eee",
                                            paddingBottom:
                                                "15px",
                                        }}
                                    >
                                        <img
                                            src={
                                                item.image
                                            }
                                            alt={
                                                item.name
                                            }
                                            style={{
                                                width:
                                                    "100px",
                                                height:
                                                    "100px",
                                                objectFit:
                                                    "cover",
                                                borderRadius:
                                                    "10px",
                                            }}
                                        />

                                        <div>
                                            <h3>
                                                {
                                                    item.name
                                                }
                                            </h3>

                                            <p>
                                                Quantity:
                                                {" "}
                                                {
                                                    item.quantity
                                                }
                                            </p>

                                            <h3
                                                style={{
                                                    color:
                                                        "#10b981",
                                                }}
                                            >
                                                ₹
                                                {item.price *
                                                    item.quantity}
                                            </h3>
                                        </div>
                                    </div>
                                )
                            )}

                            {/* TOTAL */}
                            <h1
                                style={{
                                    marginTop:
                                        "25px",
                                    color:
                                        "#111827",
                                }}
                            >
                                Total:
                                ₹
                                {order.totalPrice.toFixed(
                                    2
                                )}
                            </h1>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyOrdersPage;