export default function FlashDeals() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold text-red-600 mb-8">
        🔥 Flash Deals
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        <div className="bg-white rounded-xl shadow p-4">
          <img
            src="https://placehold.co/300x300"
            alt="Wireless Earbuds"
            className="rounded-lg"
          />
          <h3 className="mt-3 font-bold">Wireless Earbuds</h3>
          <p className="text-red-600 font-bold text-xl">₱999</p>

          <button className="mt-3 w-full bg-blue-700 text-white py-2 rounded-lg">
            Add to Cart
          </button>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <img
            src="https://placehold.co/300x300"
            alt="Gaming Mouse"
            className="rounded-lg"
          />
          <h3 className="mt-3 font-bold">Gaming Mouse</h3>
          <p className="text-red-600 font-bold text-xl">₱799</p>

          <button className="mt-3 w-full bg-blue-700 text-white py-2 rounded-lg">
            Add to Cart
          </button>
        </div>

      </div>
    </section>
  );
}