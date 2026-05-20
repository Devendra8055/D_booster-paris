import {
    useContext,
    useState,
} from "react";

import {
    CartContext,
} from "../context/CartContext";

import {
    collection,
    addDoc,
    doc,
    updateDoc,
} from "firebase/firestore";

import { db } from "../firebase";

function CheckoutPage() {
    const {
        cart,
        totalPrice,
        clearCart,
    } = useContext(CartContext);

    const [formData, setFormData] =
        useState({
            name: "",
            phone: "",
            address: "",
            city: "",
            pincode: "",
            payment: "Cash On Delivery",
        });

    const ordersCollection = collection(
        db,
        "orders"
    );

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value,
        });
    };

    // SAVE ORDER
    const saveOrder = async () => {
        try {
            // SAVE ORDER
            await addDoc(
                ordersCollection,
                {
                    customer: {
                        ...formData,

                        email:
                            localStorage.getItem(
                                "user"
                            ),
                    },

                    items: cart,

                    totalPrice:
                        totalPrice,

                    orderDate:
                        new Date().toLocaleString(),

                    status: "Pending",
                }
            );

            // REDUCE STOCK
            for (const item of cart) {
                if (
                    typeof item.id ===
                    "string" &&
                    item.id.length > 10
                ) {
                    const productRef = doc(
                        db,
                        "products",
                        item.id
                    );

                    const updatedQuantity =
                        item.quantityStock -
                        item.quantity;

                    await updateDoc(
                        productRef,
                        {
                            quantity:
                                updatedQuantity,
                        }
                    );
                }
            }

            alert(
                "Order Placed Successfully 🚀"
            );

            clearCart();

            window.location.href =
                "/my-orders";
        } catch (error) {
            alert(error.message);
        }
    };

    // PLACE ORDER
    const placeOrder = async () => {
        if (
            !formData.name ||
            !formData.phone ||
            !formData.address ||
            !formData.city ||
            !formData.pincode
        ) {
            alert("Please fill all details");

            return;
        }

        // CASH ON DELIVERY
        if (
            formData.payment ===
            "Cash On Delivery"
        ) {
            saveOrder();
        }

        // ONLINE PAYMENT
        else {
            const options = {
                key: "rzp_test_SrcSs0tmJvkvcR",

                amount:
                    totalPrice * 100,

                currency: "INR",

                name: "Booster Paris",

                description:
                    "Order Payment",

                handler:
                    async function (
                        response
                    ) {
                        alert(
                            "Payment Successful ✅"
                        );

                        saveOrder();
                    },

                prefill: {
                    name:
                        formData.name,

                    email:
                        localStorage.getItem(
                            "user"
                        ),

                    contact:
                        formData.phone,
                },

                theme: {
                    color:
                        "#10b981",
                },
            };

            const paymentObject =
                new window.Razorpay(
                    options
                );

            paymentObject.open();
        }
    };

    return (
        <div
            style={{
                padding: "20px",
                backgroundColor:
                    "#f3f4f6",
                minHeight: "100vh",
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "40px",
                    fontSize:
                        "clamp(32px, 5vw, 50px)",
                }}
            >
                Checkout 💳
            </h1>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "30px",
                    justifyContent:
                        "center",
                }}
            >
                {/* FORM */}
                <div
                    style={{
                        flex: "1 1 350px",
                        backgroundColor:
                            "white",
                        padding: "30px",
                        borderRadius:
                            "15px",
                        boxShadow:
                            "0 4px 10px rgba(0,0,0,0.1)",
                    }}
                >
                    <h2
                        style={{
                            marginBottom: "20px",
                        }}
                    >
                        Shipping Details
                    </h2>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <textarea
                        name="address"
                        placeholder="Full Address"
                        value={formData.address}
                        onChange={handleChange}
                        style={{
                            ...inputStyle,
                            height: "100px",
                        }}
                    />

                    <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    <input
                        type="text"
                        name="pincode"
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        style={inputStyle}
                    />

                    {/* PAYMENT */}
                    <select
                        name="payment"
                        value={formData.payment}
                        onChange={handleChange}
                        style={inputStyle}
                    >
                        <option>
                            Cash On Delivery
                        </option>

                        <option>
                            UPI
                        </option>

                        <option>
                            Card Payment
                        </option>
                    </select>
                </div>

                {/* SUMMARY */}
                <div
                    style={{
                        flex: "1 1 350px",
                        backgroundColor:
                            "white",
                        padding: "30px",
                        borderRadius:
                            "15px",
                        boxShadow:
                            "0 4px 10px rgba(0,0,0,0.1)",
                    }}
                >
                    <h2
                        style={{
                            marginBottom: "20px",
                        }}
                    >
                        Order Summary
                    </h2>

                    {cart.map((item) => (
                        <div
                            key={item.id}
                            style={{
                                display: "flex",
                                justifyContent:
                                    "space-between",
                                gap: "15px",
                                marginBottom:
                                    "15px",
                                borderBottom:
                                    "1px solid #eee",
                                paddingBottom:
                                    "10px",
                                flexWrap:
                                    "wrap",
                            }}
                        >
                            <div>
                                <h4>{item.name}</h4>

                                <p>
                                    Qty:
                                    {" "}
                                    {item.quantity}
                                </p>
                            </div>

                            <h4>
                                ₹
                                {item.price *
                                    item.quantity}
                            </h4>
                        </div>
                    ))}

                    <h1
                        style={{
                            marginTop: "30px",
                            color: "#10b981",
                            fontSize:
                                "clamp(28px, 5vw, 42px)",
                        }}
                    >
                        Total:
                        ₹
                        {totalPrice.toFixed(2)}
                    </h1>

                    <button
                        onClick={placeOrder}
                        style={{
                            width: "100%",
                            padding: "16px",
                            marginTop: "30px",
                            border: "none",
                            borderRadius: "10px",
                            backgroundColor:
                                "#111827",
                            color: "white",
                            fontSize: "18px",
                            cursor: "pointer",
                        }}
                    >
                        Place Order
                    </button>
                </div>
            </div>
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

export default CheckoutPage;