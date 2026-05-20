import {
    useParams,
} from "react-router-dom";

import {
    useEffect,
    useState,
    useContext,
} from "react";

import {
    collection,
    getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

import productsData from "../data";

import {
    CartContext,
} from "../context/CartContext";

function ProductPage() {
    const { id } = useParams();

    const [product, setProduct] =
        useState(null);

    const { addToCart } =
        useContext(CartContext);

    const fetchProduct =
        async () => {
            const productsCollection =
                collection(
                    db,
                    "products"
                );

            const data =
                await getDocs(
                    productsCollection
                );

            const firestoreProducts =
                data.docs.map((doc) => ({
                    ...doc.data(),
                    id: doc.id,
                }));

            const allProducts = [
                ...productsData,
                ...firestoreProducts,
            ];

            const foundProduct =
                allProducts.find(
                    (item) =>
                        item.id.toString() ===
                        id
                );

            setProduct(foundProduct);
        };

    useEffect(() => {
        fetchProduct();

        // eslint-disable-next-line
    }, [id]);

    if (!product) {
        return (
            <h1
                style={{
                    textAlign: "center",
                    marginTop: "100px",
                }}
            >
                Product Not Found ❌
            </h1>
        );
    }

    return (
        <div
            style={{
                padding: "20px",
                backgroundColor:
                    "#f3f4f6",
                minHeight: "100vh",
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "40px",
                    backgroundColor:
                        "white",
                    padding: "30px",
                    borderRadius: "15px",
                    boxShadow:
                        "0 4px 10px rgba(0,0,0,0.1)",
                }}
            >
                {/* IMAGE */}
                <div
                    style={{
                        flex: "1 1 350px",
                    }}
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: "100%",
                            borderRadius: "15px",
                            objectFit: "cover",
                            maxHeight: "500px",
                        }}
                    />
                </div>

                {/* DETAILS */}
                <div
                    style={{
                        flex: "1 1 350px",
                    }}
                >
                    <p
                        style={{
                            color: "#10b981",
                            fontWeight: "bold",
                            fontSize: "18px",
                        }}
                    >
                        {product.category}
                    </p>

                    <h1
                        style={{
                            marginTop: "10px",
                            fontSize:
                                "clamp(32px, 5vw, 50px)",
                        }}
                    >
                        {product.name}
                    </h1>

                    <h2
                        style={{
                            marginTop: "20px",
                            color: "#111827",
                            fontSize:
                                "clamp(28px, 4vw, 40px)",
                        }}
                    >
                        ₹{product.price}
                    </h2>

                    {/* STOCK */}
                    <p
                        style={{
                            marginTop: "20px",
                            color:
                                product.quantity > 0
                                    ? "green"
                                    : "red",
                            fontWeight: "bold",
                            fontSize: "18px",
                        }}
                    >
                        {product.quantity > 0
                            ? `In Stock: ${product.quantity}`
                            : "Out Of Stock"}
                    </p>

                    {/* DESCRIPTION */}
                    <p
                        style={{
                            marginTop: "30px",
                            color: "#6b7280",
                            lineHeight: "1.8",
                            fontSize: "17px",
                        }}
                    >
                        Premium quality
                        agricultural product
                        specially designed for
                        high yield performance,
                        improved crop growth,
                        and better farming
                        productivity.
                    </p>

                    {/* BUTTON */}
                    <button
                        onClick={() =>
                            addToCart({
                                ...product,
                                quantityStock:
                                    product.quantity,
                            })
                        }
                        disabled={
                            product.quantity <= 0
                        }
                        style={{
                            marginTop: "40px",
                            width: "100%",
                            padding: "16px",
                            border: "none",
                            borderRadius: "10px",
                            backgroundColor:
                                product.quantity > 0
                                    ? "#111827"
                                    : "gray",
                            color: "white",
                            fontSize: "18px",
                            cursor:
                                product.quantity > 0
                                    ? "pointer"
                                    : "not-allowed",
                        }}
                    >
                        {product.quantity > 0
                            ? "Add To Cart"
                            : "Out Of Stock"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductPage;