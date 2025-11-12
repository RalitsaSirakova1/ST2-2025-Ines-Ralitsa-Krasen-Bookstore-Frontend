import HeroSection from "../components/HeroSection";
import ProductGrid from "../components/ProductGrid";
import MiddleSection from "../components/MiddleSection";
import AccessoryShowcase from "../components/AccessoryShowcase.tsx";

const HomePage = () => {
    return (
        <>
            <HeroSection />
            <ProductGrid />
            < AccessoryShowcase/>
            <MiddleSection />

        </>
    );
};

export default HomePage;
