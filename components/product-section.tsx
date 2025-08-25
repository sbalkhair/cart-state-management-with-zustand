import type { Product } from "@/type/type";
import ProductItem from "./product";

const products: Product[] = [
  {
    id: 1,
    name: "product 1",
    price: 100,
    image: "/zustand.png",
  },
  {
    id: 2,
    name: "product 2",
    price: 200,
    image: "/zustand.png",
  },
  {
    id: 3,
    name: "product 3",
    price: 300,
    image: "/zustand.png",
  },
  {
    id: 4,
    name: "product 4",
    price: 400,
    image: "/zustand.png",
  },
  {
    id: 5,
    name: "product 5",
    price: 500,
    image: "/zustand.png",
  },
];
const ProductSection = () => {
  return (
    <div className='col-span-9 p-3 space-y-5 bg-slate-50'>
      <h1 className='font-bold text-4xl text-center bg-black text-white p-3'>Test Make shopping card</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-2'>
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductSection;
