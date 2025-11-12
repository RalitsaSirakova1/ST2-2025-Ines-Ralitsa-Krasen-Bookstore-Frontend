import { useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useNavigate } from "react-router-dom";
import type { ArrowProps } from "react-multi-carousel/lib/types";
import "../styles/product-carousel.css";

interface Product {
    id: number;
    name: string;
    description?: string | null;
    image_url?: string | null;
    price: number;
    type?: string | null;
}

/* === Custom Arrows === */
const CustomLeftArrow = ({ onClick }: ArrowProps) => (
    <button onClick={() => onClick?.()} className="custom-arrow left" aria-label="Previous">
        ◀
    </button>
);

const CustomRightArrow = ({ onClick }: ArrowProps) => (
    <button onClick={() => onClick?.()} className="custom-arrow right" aria-label="Next">
        ▶
    </button>
);

const ProductGrid = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("http://localhost:8000/products/");
                if (!res.ok) throw new Error("Failed to fetch products");
                const data = await res.json();

                // ✅ Filter only books
                const books = data.filter(
                    (p: Product) => p.type?.toLowerCase() === "book"
                );

                setProducts(books);
            } catch (err) {
                console.error("Error fetching products:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleViewDetails = (id: number) => {
        navigate(`/products/${id}`);
    };

    // ✅ Responsive breakpoints
    const responsive = {
        superLargeDesktop: { breakpoint: { max: 4000, min: 1400 }, items: 4 },
        desktop: { breakpoint: { max: 1400, min: 1024 }, items: 3 },
        tablet: { breakpoint: { max: 1024, min: 640 }, items: 2 },
        mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
    };

    // ✅ Only duplicate if you have fewer than 8 books (for proper looping)
    let filledBooks = [...products];
    if (products.length < 8 && products.length > 0) {
        while (filledBooks.length < 8) {
            filledBooks = [...filledBooks, ...products];
        }
    }

    return (
        <section className="products">
            <h2 className="section-title">📚 New Arrival Books</h2>

            {loading ? (
                <p>Loading books...</p>
            ) : filledBooks.length === 0 ? (
                <p>No books available right now.</p>
            ) : (
                <Carousel
                    responsive={responsive}
                    infinite={true}
                    keyBoardControl={true}
                    autoPlay={true}
                    autoPlaySpeed={2500}
                    shouldResetAutoplay={true}
                    pauseOnHover={true}
                    arrows={true}
                    draggable={true}
                    customLeftArrow={<CustomLeftArrow />}
                    customRightArrow={<CustomRightArrow />}
                    containerClass="carousel-container"
                    itemClass="carousel-item"
                    partialVisible={false}
                    focusOnSelect={false}
                    renderDotsOutside={false}
                    rewind={false}
                >
                    {filledBooks.map((p, idx) => (
                        <div className="product-card" key={`${p.id}-${idx}`}>
                            <img
                                src={
                                    p.image_url
                                        ? p.image_url.startsWith("/")
                                            ? `http://localhost:8000${p.image_url}`
                                            : p.image_url
                                        : "https://via.placeholder.com/200x300?text=No+Image"
                                }
                                alt={p.name}
                                className="product-image"
                            />
                            <h3 className="product-title">{p.name}</h3>
                            <p className="price">${p.price.toFixed(2)}</p>
                            {p.description && (
                                <p className="short-desc">
                                    {p.description.length > 80
                                        ? p.description.slice(0, 80) + "..."
                                        : p.description}
                                </p>
                            )}
                            <button
                                className="btn-add"
                                onClick={() => handleViewDetails(p.id)}
                            >
                                View Details
                            </button>
                        </div>
                    ))}
                </Carousel>
            )}
        </section>
    );
};

export default ProductGrid;
