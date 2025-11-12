import { useState } from "react";
import { clearCart } from "../api/cart";
import "../styles/main.css";

const OrderPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Simulate sending order to backend
        console.log("Order placed:", { name, email, address });

        await clearCart(); // Clear cart when order is done
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="order-success">
                <h1>✅ Order Confirmed!</h1>
                <p>Thank you, {name || "customer"}! Your order has been placed successfully.</p>
                <p>We’ll contact you soon at {email}.</p>
            </div>
        );
    }

    return (
        <div className="order-page">
            <h1>Complete Your Order</h1>
            <form className="order-form" onSubmit={handleSubmit}>
                <label>
                    Full Name:
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Email Address:
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Shipping Address:
                    <textarea
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        rows={3}
                        required
                    />
                </label>

                <button type="submit" className="btn-order">
                    Confirm Order
                </button>
            </form>
        </div>
    );
};

export default OrderPage;
