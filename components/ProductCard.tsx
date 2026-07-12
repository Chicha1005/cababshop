"use client";import { useCart } from "../context/CartContext";
type ProductCardProps = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({
  name,
  price,
  image,
}: ProductCardProps) {

    const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden">

      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover"
        />

        <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
          -50%
        </div>
      </div>

      <div className="p-4">

        <h3 className="font-bold text-lg">
          {name}
        </h3>

        <p className="text-yellow-500 mt-2">
          ⭐⭐⭐⭐⭐
        </p>

        <p className="text-red-600 text-2xl font-bold mt-2">
          {price}
        </p>

        <button
  onClick={addToCart}
  className="mt-4 w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl"
>
  🛒 Add to Cart
</button>

      </div>

    </div>
  );
}