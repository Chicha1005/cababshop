export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-16">

      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-2xl font-bold">
            CABABSHOP
          </h2>

          <p className="mt-3">
            Everything You Need,
            All in One Place.
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li>Home</li>
            <li>Shop</li>
            <li>Categories</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">
            Contact
          </h3>

          <p>support@cababshop.com</p>
          <p>+63 9123456789</p>
        </div>

      </div>

      <div className="bg-blue-950 text-center py-4">
        © 2026 CABABSHOP
      </div>

    </footer>
  );
}