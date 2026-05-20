import {
    useContext,
} from "react";

import {
    CartContext,
} from "../context/CartContext";

function CartPage() {
    const {
        cart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        totalPrice,
        totalItems,
        clearCart,
    } = useContext(CartContext);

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
                Shopping Cart 🛒
            </h1>

            {cart.length === 0 ? (
                <h2
                    style={{
                        textAlign: "center",
                        color: "gray",
                    }}
                >
                    Cart Is Empty
                </h2>
            ) : (
                <>
                    {/* CART ITEMS */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection:
                                "column",
                            gap: "20px",
                            maxWidth: "1000px",
                            margin: "0 auto",
                        }}
                    >
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "20px",
                                    backgroundColor:
                                        "white",
                                    padding: "20px",
                                    borderRadius:
                                        "15px",
                                    alignItems:
                                        "center",
                                    boxShadow:
                                        "0 4px 10px rgba(0,0,0,0.1)",
                                }}
                            >
                                {/* IMAGE */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    style={{
                                        width: "100%",
                                        maxWidth: "180px",
                                        height: "180px",
                                        objectFit:
                                            "cover",
                                        borderRadius:
                                            "10px",
                                    }}
                                />

                                {/* DETAILS */}
                                <div
                                    style={{
                                        flex: 1,
                                        minWidth: "250px",
                                    }}
                                >
                                    <h2>{item.name}</h2>

                                    <p>
                                        {item.category}
                                    </p>

                                    <h3
                                        style={{
                                            color:
                                                "#10b981",
                                        }}
                                    >
                                        ₹{item.price}
                                    </h3>

                                    {/* QUANTITY */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems:
                                                "center",
                                            gap: "15px",
                                            marginTop: "15px",
                                            flexWrap:
                                                "wrap",
                                        }}
                                    >
                                        <button
                                            onClick={() =>
                                                decreaseQuantity(
                                                    item.id
                                                )
                                            }
                                            style={
                                                qtyButton
                                            }
                                        >
                                            -
                                        </button>

                                        <h3>
                                            {
                                                item.quantity
                                            }
                                        </h3>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(
                                                    item.id
                                                )
                                            }
                                            style={
                                                qtyButton
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* REMOVE */}
                                    <button
                                        onClick={() =>
                                            removeFromCart(
                                                item.id
                                            )
                                        }
                                        style={{
                                            marginTop:
                                                "20px",
                                            padding:
                                                "10px 18px",
                                            border: "none",
                                            borderRadius:
                                                "8px",
                                            backgroundColor:
                                                "#ef4444",
                                            color:
                                                "white",
                                            cursor:
                                                "pointer",
                                            fontWeight:
                                                "bold",
                                        }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* SUMMARY */}
                    <div
                        style={{
                            backgroundColor:
                                "white",
                            maxWidth: "1000px",
                            margin:
                                "40px auto 0 auto",
                            padding: "30px",
                            borderRadius:
                                "15px",
                            boxShadow:
                                "0 4px 10px rgba(0,0,0,0.1)",
                        }}
                    >
                        <h2>
                            Total Items:
                            {" "}
                            {totalItems}
                        </h2>

                        <h1
                            style={{
                                color:
                                    "#10b981",
                                marginTop:
                                    "15px",
                                fontSize:
                                    "clamp(30px, 5vw, 45px)",
                            }}
                        >
                            Total Price:
                            ₹
                            {totalPrice.toFixed(
                                2
                            )}
                        </h1>

                        {/* CHECKOUT */}
                        <button
                            onClick={() =>
                            (window.location.href =
                                "/checkout")
                            }
                            style={{
                                width: "100%",
                                padding:
                                    "16px",
                                marginTop:
                                    "25px",
                                border: "none",
                                borderRadius:
                                    "10px",
                                backgroundColor:
                                    "#111827",
                                color:
                                    "white",
                                fontSize:
                                    "18px",
                                cursor:
                                    "pointer",
                            }}
                        >
                            Proceed To Checkout
                        </button>

                        {/* CLEAR */}
                        <button
                            onClick={clearCart}
                            style={{
                                width: "100%",
                                padding:
                                    "16px",
                                marginTop:
                                    "15px",
                                border: "none",
                                borderRadius:
                                    "10px",
                                backgroundColor:
                                    "#ef4444",
                                color:
                                    "white",
                                fontSize:
                                    "18px",
                                cursor:
                                    "pointer",
                            }}
                        >
                            Clear Cart
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

const qtyButton = {
    width: "42px",
    height: "42px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#111827",
    color: "white",
    cursor: "pointer",
    fontSize: "20px",
};

export default CartPage;