export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg cursor-pointer">
          📱
          <p className="mt-3 font-semibold">Mobile Phones</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg cursor-pointer">
          💻
          <p className="mt-3 font-semibold">Computers</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg cursor-pointer">
          👕
          <p className="mt-3 font-semibold">Fashion</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg cursor-pointer">
          🏠
          <p className="mt-3 font-semibold">Home & Living</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg cursor-pointer">
          💄
          <p className="mt-3 font-semibold">Beauty</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center hover:shadow-lg cursor-pointer">
          🥫
          <p className="mt-3 font-semibold">Groceries</p>
        </div>
      </div>
    </section>
  );
}