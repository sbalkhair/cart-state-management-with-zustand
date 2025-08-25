"use client";
import { useCartStore } from "@/app/store/cart-store";
import type { Product } from "@/type/type";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const ProductItem = ({ product }: { product: Product }) => {
  const { addProduct } = useCartStore();

  const handleAddToCart = () => addProduct(product);
  return (
    <div>
      <Card>
        <CardContent className='space-y-4'>
          <div className='relative w-full h-40 rounded-2xl overflow-auto'>
            <Image src={product.image} alt={product.name} fill />
          </div>
          <h2 className='font-bold text-xl text-center bg-slate-100 p-2 rounded'>{product.name}</h2>
          <div className='flex items-center justify-between'>
            <div>
              <b>Price</b>:{product.price}
            </div>
            <Button onClick={handleAddToCart}>Add to cart</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductItem;
