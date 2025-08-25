"use client";

import { useCartStore } from "@/app/store/cart-store";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import { Button } from "./ui/button";

const CartSection = () => {
  const { removeProduct, products, clearCart } = useCartStore();

  const handleClearCart = () => clearCart();
  const handleDeleteFromCart = (id: number) => {
    removeProduct(id);
  };
  return (
    <div className='col-span-3 bg-slate-100'>
      <div className='p-4 space-y-5'>
        <div className='flex flex-col gap-2 items-center justify-center'>
          <Image src={"/zustand.png"} alt='logo' width={100} height={100} />
          <div className='flex items-center gap-2'>
            <h1 className='font-bold text-2xl '>Cart </h1>
            <span>
              (<span className='text-green-500'>{products.length}</span>)
            </span>
          </div>
        </div>
        {products.length === 0 && <p className='text-center text-muted-foreground italic'>Your cart empty!</p>}
        {products.length > 0 && (
          <Button variant={"destructive"} className='w-full' onClick={handleClearCart}>
            <Trash2 />
            Clear
          </Button>
        )}
        <div className='flex flex-wrap items-center gap-2 '>
          {products.map((product, index) => (
            <div key={index} onClick={() => handleDeleteFromCart(product.id)}>
              <div className='bg-white rounded-2xl px-4 py-1 flex items-center gap-4'>
                <span>{product.name}</span> <Trash2 className='text-red-500 size-4' />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CartSection;
