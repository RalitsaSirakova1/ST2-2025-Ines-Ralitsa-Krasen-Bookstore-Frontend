import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type Product = {
    id: number;
    name: string;
    description: string;
    image_url: string;
    price: number;
    type: string;
};

const AccessoryShowcase = () => {
    const [accessories, setAccessories] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAccessories = async () => {
            try {
                const res = await fetch("http://127.0.0.1:8000/products/");
                if (!res.ok) throw new Error("Failed to fetch products");
                const data: Product[] = await res.json();

                // Filter only accessories
                const filtered = data
                    .filter((p) => p.type?.toLowerCase() === "accessory")
                    .slice(0, 3); // only 3 items
                setAccessories(filtered);
            } catch (err) {
                console.error("Error fetching accessories:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAccessories();
    }, []);

    if (loading) return <p className="text-center mt-5">Loading accessories...</p>;
    if (accessories.length === 0) return null;

    return (
        <section className="accessory-section">
            <h2 className="section-title">Reader’s Accessories</h2>
            <div className="accessory-grid">
                {accessories.map((item) => (
                    <div className="accessory-card" key={item.id}>
                        <img
                            src={
                                item.image_url.startsWith("/")
                                    ? `http://127.0.0.1:8000${item.image_url}`
                                    : item.image_url
                            }
                            alt={item.name}
                        />
                        <h3>{item.name}</h3>
                        <p className="price">${item.price.toFixed(2)}</p>
                        <p className="desc">
                            {item.description?.length > 60
                                ? item.description.slice(0, 60) + "..."
                                : item.description}
                        </p>
                        <button
                            className="btn-view"
                            onClick={() => navigate(`/products/${item.id}`)}
                        >
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AccessoryShowcase;
