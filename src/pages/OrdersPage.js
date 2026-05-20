import {
    useEffect,
    useState,
} from "react";

import {
    collection,
    getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

function OrdersPage() {
    const [orders, setOrders] =
        useState([]);

    const ordersCollection =
        collection(db, "orders");

    const fetchOrders = async () => {
        const data = await getDocs(
            ordersCollection
        );

        const fetchedOrders =
            data.docs.map((doc) => ({
                ...doc.data(),
                id: doc.id,
            }));

        setOrders(fetchedOrders);
    };

    useEffect(() => {
        fetchOrders();

        // eslint-disable-next-line
    }, []);

    return (
        <div
            style={{
                padding: "40px",
                backgroundColor: "#f3f4f6",
                minHeight: "100vh",
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "40px",
                }}
            >
                Orders Management 📦
            </h1>

            {orders.length === 0 ? (
                <h2
                    style={{
                        textAlign: "center",
                        color: "gray",
                    }}
                >
                    No Orders Yet
                </h2>
            ) : (
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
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
                                borderRadius: "12px",
                                boxShadow:
                                    "0 4px 10px rgba(0,0,0,0.1)",
                            }}
                        >
                            {/* CUSTOMER */}
                            <h2
                                style={{
                                    marginBottom: "20px",
                                }}
                            >
                                Customer Details
                            </h2>

                            <p>
                                <strong>
                                    Name:
                                </strong>{" "}
                                {
                                    order.customer
                                        .name
                                }
                            </p>

                            <p>
                                <strong>
                                    Phone:
                                </strong>{" "}
                                {
                                    order.customer
                                        .phone
                                }
                            </p>

                            <p>
                                <strong>
                                    Address:
                                </strong>{" "}
                                {
                                    order.customer
                                        .address
                                }
                                ,{" "}
                                {
                                    order.customer
                                        .city
                                }{" "}
                                -{" "}
                                {
                                    order.customer
                                        .pincode
                                }
                            </p>

                            <p>
                                <strong>
                                    Payment:
                                </strong>{" "}
                                {
                                    order.customer
                                        .payment
                                }
                            </p>

                            <p>
                                <strong>
                                    Order Date:
                                </strong>{" "}
                                {
                                    order.orderDate
                                }
                            </p>

                            {/* PRODUCTS */}
                            <h2
                                style={{
                                    marginTop: "30px",
                                    marginBottom:
                                        "20px",
                                }}
                            >
                                Ordered Products
                            </h2>

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection:
                                        "column",
                                    gap: "20px",
                                }}
                            >
                                {order.items.map(
                                    (item) => (
                                        <div
                                            key={
                                                item.id
                                            }
                                            style={{
                                                display:
                                                    "flex",
                                                gap: "20px",
                                                alignItems:
                                                    "center",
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
                                                    Qty:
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
                            </div>

                            {/* TOTAL */}
                            <h1
                                style={{
                                    marginTop: "30px",
                                    color: "#111827",
                                }}
                            >
                                Total Order Value:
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

export default OrdersPage;