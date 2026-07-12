import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">

      <h2 className="text-3xl font-bold mb-8">
        ⭐ Featured Products
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        <ProductCard
          name="Gaming Laptop"
          price="₱45,999"
          image="https://placehold.co/400x400"
        />

        <ProductCard
          name="iPhone 15 Pro"
          price="₱69,999"
          image="https://placehold.co/400x400"
        />

        <ProductCard
          name="Mechanical Keyboard"
          price="₱2,499"
          image="https://placehold.co/400x400"
        />

        <ProductCard
          name="Gaming Headset"
          price="₱1,999"
          image="https://placehold.co/400x400"
        />

      </div>

    </section>
  );
}