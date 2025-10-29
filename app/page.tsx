"use client";
import Image from "next/image";

export default function Page() {
  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* 🎥 Background Video */}
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/sw.mp4" type="video/mp4" />
      </video>

      {/* 🌟 Navbar */}
      <nav className="flex justify-between items-center p-6 bg-gradient-to-r from-orange-500/80 to-purple-600/80 backdrop-blur-md shadow-lg">
        <h1 className="text-3xl font-extrabold tracking-wide">🍩 Sweet Delights</h1>
        <div className="space-x-6 text-lg font-semibold">
          <a href="#home" className="hover:text-yellow-200">Home</a>
          <a href="#about" className="hover:text-yellow-200">About</a>
          <a href="#order" className="hover:text-yellow-200">Order</a>
          <a href="#contact" className="hover:text-yellow-200">Contact</a>
        </div>
      </nav>

      {/* 🏠 Home Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-orange-400/40 to-purple-700/40"
      >
        <h2 className="text-5xl font-bold mb-4 drop-shadow-lg">Welcome to Sweet Delights</h2>
        <p className="text-xl max-w-2xl mb-8">
          The land of sweetness, where every dessert is crafted with love.  
          Taste the joy in every bite!
        </p>
        <Image
          src="/cake1.jpg"
          alt="Delicious Cake"
          width={600}
          height={400}
          className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
        />
      </section>

      {/* 🍰 About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-t from-orange-400/40 to-purple-700/40"
      >
        <h2 className="text-4xl font-bold mb-4">About Sweet Delights</h2>
        <p className="max-w-3xl text-lg mb-8">
          At Sweet Delights, we believe desserts bring happiness.  
          From creamy cheesecakes to warm brownies, each recipe is made to make your day brighter.  
          Fresh ingredients, perfect taste — that’s our promise.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Image src="/sweet1.jpg" alt="Cupcake" width={300} height={200} className="rounded-xl shadow-lg" />
          <Image src="/sweet2.jpg" alt="Cookies" width={300} height={200} className="rounded-xl shadow-lg" />
          <Image src="/sweet3.jpg" alt="Pastry" width={300} height={200} className="rounded-xl shadow-lg" />
        </div>
      </section>

      {/* 🛍️ Order Section */}
      <section
        id="order"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-r from-orange-400/40 to-purple-600/40"
      >
        <h2 className="text-4xl font-bold mb-4">Order Now</h2>
        <p className="max-w-xl text-lg mb-6">
          Craving something sweet? Order your favorite desserts now and get them delivered fresh to your doorstep!
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
          🍰 Place Order
        </button>
        <Image
          src="/or.jpg"
          alt="Order Dessert"
          width={500}
          height={350}
          className="rounded-2xl shadow-xl mt-8 hover:scale-105 transition-transform duration-500"
        />
      </section>

      {/* 📞 Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-t from-purple-600/40 to-orange-400/40"
      >
        <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
        <p className="text-lg mb-8">We’d love to hear from you! Reach out to share your sweet moments 💖</p>
        <form className="bg-white/70 p-8 rounded-2xl shadow-xl w-full max-w-md text-gray-800 backdrop-blur-md">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-lg mb-4" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-lg mb-4" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-lg h-28 mb-4"></textarea>
          <button className="bg-purple-600 text-white w-full py-3 rounded-lg hover:bg-purple-700 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* 🌈 Footer */}
      <footer className="bg-gradient-to-r from-orange-500 to-purple-600 text-center py-4 text-white font-semibold shadow-lg">
        © {new Date().getFullYear()} Sweet Delights | Designed by Samra Manak 🍩
      </footer>
    </main>
  );
}
