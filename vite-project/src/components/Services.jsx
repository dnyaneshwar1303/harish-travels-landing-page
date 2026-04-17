
function Services() {
  return (
    <section id="services" className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-8 ">Our Services</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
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
  );
}

export default Services;