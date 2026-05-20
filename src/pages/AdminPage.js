import { useEffect, useState } from "react";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
} from "firebase/firestore";

import { db } from "../firebase";

function AdminPage() {
    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        image: "",
        quantity: "",
    });

    const productsCollection = collection(
        db,
        "products"
    );

    const fetchProducts = async () => {
        const data = await getDocs(productsCollection);

        const filteredData = data.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id,
        }));

        setProducts(filteredData);
    };

    useEffect(() => {
        fetchProducts();

        // eslint-disable-next-line
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const addProduct = async () => {
        if (
            !formData.name ||
            !formData.price ||
            !formData.category ||
            !formData.image ||
            !formData.quantity
        ) {
            alert("Please fill all fields");

            return;
        }

        await addDoc(productsCollection, {
            ...formData,
        });

        alert("Product Added Successfully 🔥");

        setFormData({
            name: "",
            price: "",
            category: "",
            image: "",
            quantity: "",
        });

        fetchProducts();
    };

    const deleteProduct = async (id) => {
        const productDoc = doc(
            db,
            "products",
            id
        );

        await deleteDoc(productDoc);

        fetchProducts();
    };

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
                    color: "#111827",
                }}
            >
                Admin Inventory Dashboard 🔥
            </h1>

            {/* FORM */}
            <div
                style={{
                    backgroundColor: "white",
                    padding: "30px",
                    borderRadius: "12px",
                    maxWidth: "600px",
                    margin: "0 auto 50px auto",
                    boxShadow:
                        "0 4px 10px rgba(0,0,0,0.1)",
                }}
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={formData.name}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <input
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    value={formData.image}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Stock Quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <button
                    onClick={addProduct}
                    style={{
                        width: "100%",
                        padding: "14px",
                        backgroundColor: "#111827",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "16px",
                    }}
                >
                    Add Product
                </button>
            </div>

            {/* PRODUCTS */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "30px",
                }}
            >
                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            backgroundColor: "white",
                            borderRadius: "12px",
                            overflow: "hidden",
                            boxShadow:
                                "0 4px 10px rgba(0,0,0,0.1)",
                        }}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            style={{
                                width: "100%",
                                height: "220px",
                                objectFit: "cover",
                            }}
                        />

                        <div style={{ padding: "20px" }}>
                            <h2>{product.name}</h2>

                            <p>{product.category}</p>

                            <h3
                                style={{
                                    color: "#10b981",
                                }}
                            >
                                ₹{product.price}
                            </h3>

                            <p
                                style={{
                                    color:
                                        product.quantity > 0
                                            ? "green"
                                            : "red",
                                    fontWeight: "bold",
                                }}
                            >
                                {product.quantity > 0
                                    ? `Stock: ${product.quantity}`
                                    : "Out Of Stock"}
                            </p>

                            <button
                                onClick={() =>
                                    deleteProduct(product.id)
                                }
                                style={{
                                    width: "100%",
                                    padding: "12px",
                                    backgroundColor: "red",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "8px",
                                    cursor: "pointer",
                                    marginTop: "15px",
                                }}
                            >
                                Delete Product
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
};

export default AdminPage;