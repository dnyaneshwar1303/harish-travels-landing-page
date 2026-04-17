
function WhyChoose() {
  return (
    <section className="p-10 bg-gray-100 text-center">
        <h2 className="text-2xl font-bold mb-8 ">Why Choose Us</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 hover:bg-white border-5 border-white hover:border-black rounded transition shadow">✔ Best Price</div>
          <div className="p-4 hover:bg-white border-5 border-white hover:border-black rounded transition shadow">✔ Safe Travel</div>
          <div className="p-4 hover:bg-white border-5 border-white hover:border-black rounded transition shadow">✔ 24/7 Support</div>
        </div>
      </section>
  );
}

export default WhyChoose;