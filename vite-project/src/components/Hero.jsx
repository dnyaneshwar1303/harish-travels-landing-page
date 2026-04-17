
function Hero({ scrollToSection }) {
  return (
    <section id="home" className="relative h-[80vh] overflow-hidden group">

        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="travel"
          className="w-full h-full object-cover transition duration-700 ease-in-out group-hover:scale-150"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Text Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
          <h2 className="text-3xl md:text-5xl px-4 text-center font-bold mb-4 leading-tight">
            Explore with Harish Tours and Travels
          </h2>
          <p className="mb-6">
            Comfortable and affordable travel services
          </p>
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-white text-blue-600 px-6 py-2 rounded hover:bg-gray-400 transition"
          >
            Book Now
          </button>
        </div>

      </section>
  );
}

export default Hero;