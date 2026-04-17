
function Fleet(){
    return(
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
              <h2 className="text-sm md:text-xl font-bold">Cab</h2>
              <p className="text-xs md:text-base">for upto 4 seats</p>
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
              <h2 className="text-sm md:text-xl font-bold">Tempo</h2>
              <p className="text-xs md:text-base">for upto 13 seats</p>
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
              <h2 className="text-sm md:text-xl font-bold">Bus</h2>
              <p className="text-xs md:text-base">for upto 50 seats</p>
              <button className="mt-2 border-2 border-white px-4 py-2 rounded hover:border-black hover:bg-white hover:text-black transition">
                More Details
              </button>
            </div>
          </div>
        </div>
      </section>
    )
};

export default Fleet;