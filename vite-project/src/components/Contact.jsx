
function Contact(){
    return(
         <section id="contact" className="p-6 md:p-10 bg-blue-600 text-white">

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
    )
};

export default Contact;