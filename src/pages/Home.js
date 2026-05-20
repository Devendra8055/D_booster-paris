import {
    useEffect,
    useState,
    useContext,
} from "react";

import {
    Link,
} from "react-router-dom";

import {
    collection,
    getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

import productsData from "../data";

import {
    CartContext,
} from "../context/CartContext";

function Home() {
    const [products, setProducts] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [category, setCategory] =
        useState("All");

    const [sort, setSort] =
        useState("");

    const { addToCart } =
        useContext(CartContext);

    // FETCH PRODUCTS
    const fetchProducts =
        async () => {
            try {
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
                    data.docs.map(
                        (doc) => ({
                            ...doc.data(),
                            id: doc.id,
                        })
                    );

                const allProducts = [
                    ...productsData,
                    ...firestoreProducts,
                ];

                setProducts(allProducts);
            } catch (error) {
                console.log(error);
            }
        };

    useEffect(() => {
        fetchProducts();

        // eslint-disable-next-line
    }, []);

    // FILTER
    let filteredProducts =
        products.filter((product) =>
            product.name
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    // CATEGORY
    if (category !== "All") {
        filteredProducts =
            filteredProducts.filter(
                (product) =>
                    product.category ===
                    category
            );
    }

    // SORT
    if (sort === "low") {
        filteredProducts.sort(
            (a, b) =>
                a.price - b.price
        );
    }

    if (sort === "high") {
        filteredProducts.sort(
            (a, b) =>
                b.price - a.price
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
            {/* TITLE */}
            <h1
                style={{
                    textAlign: "center",
                    fontSize: "clamp(35px, 6vw, 60px)",
                    marginBottom: "30px",
                }}
            >
                Booster Paris 🌱
            </h1>

            {/* SEARCH */}
            <div
                style={{
                    display: "flex",
                    justifyContent:
                        "center",
                    marginBottom: "30px",
                }}
            >
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) =>
                        setSearch(
                            e.target.value
                        )
                    }
                    style={{
                        width: "100%",
                        maxWidth: "500px",
                        padding: "14px",
                        borderRadius: "10px",
                        border:
                            "1px solid #ccc",
                        fontSize: "16px",
                    }}
                />
            </div>

            {/* CATEGORY */}
            <div
                style={{
                    display: "flex",
                    justifyContent:
                        "center",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "30px",
                }}
            >
                {[
                    "All",
                    "Premium",
                    "Seeds",
                    "Fast Growth",
                    "Onion",
                ].map((cat) => (
                    <button
                        key={cat}
                        onClick={() =>
                            setCategory(cat)
                        }
                        style={{
                            padding:
                                "10px 18px",
                            border: "none",
                            borderRadius:
                                "10px",
                            backgroundColor:
                                category === cat
                                    ? "#10b981"
                                    : "#111827",
                            color: "white",
                            cursor: "pointer",
                            fontWeight: "bold",
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* SORT */}
            <div
                style={{
                    display: "flex",
                    justifyContent:
                        "center",
                    marginBottom: "40px",
                }}
            >
                <select
                    value={sort}
                    onChange={(e) =>
                        setSort(
                            e.target.value
                        )
                    }
                    style={{
                        padding: "12px",
                        borderRadius: "10px",
                        border:
                            "1px solid #ccc",
                        fontSize: "16px",
                        width: "100%",
                        maxWidth: "250px",
                    }}
                >
                    <option value="">
                        Sort Products
                    </option>

                    <option value="low">
                        Price: Low To High
                    </option>

                    <option value="high">
                        Price: High To Low
                    </option>
                </select>
            </div>

            {/* PRODUCTS */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "25px",
                }}
            >
                {filteredProducts.map(
                    (product) => (
                        <div
                            key={product.id}
                            style={{
                                backgroundColor:
                                    "white",
                                borderRadius:
                                    "15px",
                                overflow:
                                    "hidden",
                                boxShadow:
                                    "0 4px 10px rgba(0,0,0,0.1)",
                            }}
                        >
                            {/* IMAGE */}
                            <Link
                                to={`/product/${product.id}`}
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{
                                        width: "100%",
                                        height: "250px",
                                        objectFit:
                                            "cover",
                                    }}
                                />
                            </Link>

                            {/* DETAILS */}
                            <div
                                style={{
                                    padding: "20px",
                                }}
                            >
                                <p
                                    style={{
                                        color:
                                            "#10b981",
                                        fontWeight:
                                            "bold",
                                    }}
                                >
                                    {
                                        product.category
                                    }
                                </p>

                                <h2
                                    style={{
                                        margin:
                                            "10px 0",
                                        fontSize:
                                            "22px",
                                    }}
                                >
                                    {product.name}
                                </h2>

                                <h3
                                    style={{
                                        color:
                                            "#111827",
                                    }}
                                >
                                    ₹{product.price}
                                </h3>

                                {/* STOCK */}
                                <p
                                    style={{
                                        marginTop:
                                            "10px",
                                        color:
                                            product.quantity >
                                                0
                                                ? "green"
                                                : "red",
                                        fontWeight:
                                            "bold",
                                    }}
                                >
                                    {product.quantity >
                                        0
                                        ? `In Stock: ${product.quantity}`
                                        : "Out Of Stock"}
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
                                        product.quantity <=
                                        0
                                    }
                                    style={{
                                        width: "100%",
                                        padding:
                                            "14px",
                                        marginTop:
                                            "20px",
                                        border: "none",
                                        borderRadius:
                                            "10px",
                                        backgroundColor:
                                            product.quantity >
                                                0
                                                ? "#111827"
                                                : "gray",
                                        color: "white",
                                        cursor:
                                            product.quantity >
                                                0
                                                ? "pointer"
                                                : "not-allowed",
                                        fontSize:
                                            "16px",
                                    }}
                                >
                                    {product.quantity >
                                        0
                                        ? "Add To Cart"
                                        : "Out Of Stock"}
                                </button>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}

export default Home;