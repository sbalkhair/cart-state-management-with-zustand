import CartSection from "@/components/cart-section";
import ProductSection from "@/components/product-section";

export default function Home() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-12  md:min-h-screen'>
      <ProductSection />
      <CartSection />
    </div>
  );
}
