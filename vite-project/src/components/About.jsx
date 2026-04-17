
function About() {
  return (
    <section id="about" className="p-10 bg-gray-100">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT - IMAGE */}
          <div className='relative border-2'>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgbdMq4TykbgzLembKgQSyL67OaTqVPADI4A&s"
              alt="travel"
              className="rounded-lg shadow"
            />
            <div className="hidden md:block absolute top-1/2 right-4 transform -translate-y-1/2 ">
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
  );
}

export default About;