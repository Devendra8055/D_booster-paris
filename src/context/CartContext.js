import {
    createContext,
    useState,
    useEffect,
} from "react";

export const CartContext =
    createContext();

function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const savedCart =
            localStorage.getItem("cart");

        return savedCart
            ? JSON.parse(savedCart)
            : [];
    });

    // SAVE TO LOCAL STORAGE
    useEffect(() => {
        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );
    }, [cart]);

    // ADD TO CART
    const addToCart = (product) => {
        // OUT OF STOCK CHECK
        if (product.quantity <= 0) {
            alert("Product Out Of Stock ❌");

            return;
        }

        const existingProduct = cart.find(
            (item) => item.id === product.id
        );

        // CHECK MAX STOCK LIMIT
        if (
            existingProduct &&
            existingProduct.quantity >=
            product.quantity
        ) {
            alert(
                "Maximum stock limit reached 🚫"
            );

            return;
        }

        if (existingProduct) {
            const updatedCart = cart.map(
                (item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity:
                                item.quantity + 1,
                        }
                        : item
            );

            setCart(updatedCart);
        } else {
            setCart([
                ...cart,
                {
                    ...product,
                    quantity: 1,
                },
            ]);
        }

        alert("Added To Cart ✅");
    };

    // INCREASE QUANTITY
    const increaseQuantity = (id) => {
        const updatedCart = cart.map(
            (item) => {
                if (item.id === id) {
                    // STOCK LIMIT CHECK
                    if (
                        item.quantity >=
                        item.stock
                    ) {
                        alert(
                            "No more stock available 🚫"
                        );

                        return item;
                    }

                    return {
                        ...item,
                        quantity:
                            item.quantity + 1,
                    };
                }

                return item;
            }
        );

        setCart(updatedCart);
    };

    // DECREASE QUANTITY
    const decreaseQuantity = (id) => {
        const updatedCart = cart
            .map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity:
                            item.quantity - 1,
                    }
                    : item
            )
            .filter(
                (item) => item.quantity > 0
            );

        setCart(updatedCart);
    };

    // REMOVE ITEM
    const removeFromCart = (id) => {
        const updatedCart = cart.filter(
            (item) => item.id !== id
        );

        setCart(updatedCart);
    };

    // CLEAR CART
    const clearCart = () => {
        setCart([]);
    };

    // TOTAL PRICE
    const totalPrice = cart.reduce(
        (total, item) =>
            total +
            item.price * item.quantity,
        0
    );

    // TOTAL ITEMS
    const totalItems = cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                clearCart,
                totalPrice,
                totalItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;