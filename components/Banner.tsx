export default function Banner() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-3xl text-white p-10 flex flex-col md:flex-row items-center justify-between">

        <div>
          <p className="text-yellow-300 font-bold text-lg">
            🔥 MEGA SALE
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Up to 70% OFF
          </h2>

          <p className="mt-4 text-xl">
            Electronics • Fashion • Beauty • Home
          </p>

          <button className="mt-8 bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-xl font-bold">
            Shop Now
          </button>
        </div>

        <div className="text-8xl mt-8 md:mt-0">
          🛍️
        </div>

      </div>
    </section>
  );
}