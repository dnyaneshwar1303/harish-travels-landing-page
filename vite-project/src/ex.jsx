import './App.css';
function App() {

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 shadow-md sticky top-0 bg-white z-50">
        <h1 className=" text-4xl md:text-4xl font-bold">Harish Travels</h1>
        <ul className="flex gap-6 text-sm cursor-pointer">
          <li onClick={() => scrollToSection("home")} className="hover:text-blue-600">Home</li>
          <li onClick={() => scrollToSection("about")}>About</li>
          <li onClick={() => scrollToSection("services")} className="hover:text-blue-600">Services</li>
          <li onClick={() => scrollToSection("contact")} className="hover:text-blue-600">Contact</li>
        </ul>
      </nav>

      {/* Hero */}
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Explore with Harish Travels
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

      {/* About */}
      <section id="about" className="p-10 bg-gray-100">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT - IMAGE */}
          <div className='relative border-2'>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgbdMq4TykbgzLembKgQSyL67OaTqVPADI4A&s"
              alt="travel"
              className="rounded-lg shadow"
            />
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2 ">
              <h2 className="font-bold">Your Journey, Our Responsibility</h2>
              <p>‣ Comfort</p>
              <p>‣ Safety</p>
              <p>‣ Reliability</p>
            </div>
          </div>

          {/* RIGHT - TEXT */}
          <div>
            <h2 className="text-3xl font-bold mb-4 text-blue-600">
              About Us
            </h2>

            <p className="mb-4 text-gray-700">
              Harish Travels provides reliable and comfortable travel services
              including cab booking, tempo travellers, and bus rentals.
            </p>

            <p className="mb-4 text-gray-700">
              We focus on customer satisfaction, safety, and affordable pricing
              for all types of travel needs.
            </p>

            <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition">
              Read More
            </button>
          </div>

        </div>

      </section>

      {/* Services */}
      <section id="services" className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-8 ">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-200 p-6 border rounded-lg hover:bg-gray-500  shadow hover:scale-105 transition">
            <h3 className="font-semibold text-lg">Cab Service</h3>
            <p>Easy city rides</p>
          </div>

          <div className="bg-gray-200 hover:bg-gray-500 p-6 border rounded-lg shadow hover:scale-105 transition">
            <h3 className="font-semibold text-lg">Tempo Traveller</h3>
            <p>Best for group trips</p>
          </div>

          <div className="bg-gray-200 hover:bg-gray-500 p-6 border rounded-lg shadow hover:scale-105 transition">
            <h3 className="font-semibold text-lg">Bus Rental</h3>
            <p>Corporate & tours</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-2xl font-bold mb-8 ">Why Choose Us</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 hover:bg-white border-5 border-white hover:border-black rounded transition shadow">✔ Best Price</div>
          <div className="p-4 hover:bg-white border-5 border-white hover:border-black rounded transition shadow">✔ Safe Travel</div>
          <div className="p-4 hover:bg-white border-5 border-white hover:border-black rounded transition shadow">✔ 24/7 Support</div>
        </div>
      </section>

      {/* Fleet */}
      <section className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-8">Our Fleet</h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="relative">
            <img
              src="https://static.vecteezy.com/system/resources/previews/003/129/062/non_2x/taxi-car-cartoon-illustration-vector.jpg"
              alt="cab"
              className="rounded-lg hover:scale-105 transition"
            />

            <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/40 text-white rounded-lg">
              <h2 className="text-xl font-bold">Cab</h2>
              <p>for upto 4 seats</p>
              <button className="mt-2 border-2 border-white px-4 py-2 rounded hover:border-black hover:bg-white hover:text-black transition">
                More Details
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://image.made-in-china.com/202f0j00REfeyMpGvQcC/Hot-Sale-JAC-Sunway-Mini-Bus-Range-Mileage-140km-18seats-Exdress-Mercedes-Bus-4X2-Vehices.webp"
              alt="tempo"
              className="rounded-lg hover:scale-105 transition"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/40 text-white rounded-lg">
              <h2 className="text-xl font-bold">Tempo</h2>
              <p>for upto 13 seats</p>
              <button className="mt-2 border-2 border-white px-4 py-2 rounded hover:border-black hover:bg-white hover:text-black transition">
                More Details
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://jcbl.com/x_images/banner/1687956011Inner_.jpg"
              alt="bus"
              className="rounded-lg hover:scale-105 transition"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/40 text-white rounded-lg">
              <h2 className="text-xl font-bold">Bus</h2>
              <p>for upto 50 seats</p>
              <button className="mt-2 border-2 border-white px-4 py-2 rounded hover:border-black hover:bg-white hover:text-black transition">
                More Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-10 bg-blue-600 text-white">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT SIDE (Tera content) */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <p>Email: info@harishtravels.com</p>
            <p className="mb-4">Phone: +91 9874653257</p>

            <button className="bg-white text-blue-600 px-5 py-2 rounded hover:bg-gray-300 transition">
              Call Now
            </button>
          </div>

          {/* RIGHT SIDE (Form ya kuch aur) */}
          <div className="bg-white p-6 rounded-lg text-black">
            <input
              type="text"
              placeholder="Name"
              className="w-full mb-3 p-2 border rounded"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full mb-3 p-2 border rounded"
            />
            <input
              type="number"
              placeholder="Phone Number"
              className="w-full mb-3 p-2 border rounded"
            />
            <textarea
              placeholder="Message"
              className="w-full mb-3 p-2 border rounded"
            ></textarea>

            <button className="w-full bg-blue-300 hover:bg-blue-600 text-white py-2 rounded">
              Submit
            </button>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="text-center p-5 bg-gray-900 text-white">
        © 2026 Harish Travels
      </footer>

    </div>
  );
}

export default App;