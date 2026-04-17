
function Footer({scrollToSection}) {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-5">
  <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-8">

    {/* Brand */}
    <div>
      <h2 className="text-2xl font-bold mb-3">Harish Travels</h2>
      <p className="text-gray-400">
        Safe, comfortable and affordable travel services for all your journeys.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
      <ul className="space-y-2 text-gray-400">
        <li className="hover:text-white cursor-pointer" onClick={() => scrollToSection("home")}>Home</li>
        <li className="hover:text-white cursor-pointer" onClick={() => scrollToSection("about")}>About</li>
        <li className="hover:text-white cursor-pointer" onClick={() => scrollToSection("services")}>Services</li>
        <li className="hover:text-white cursor-pointer" onClick={() => scrollToSection("contact")}>Contact</li>
      </ul>
    </div>

    {/* Contact Info */}
    <div>
      <h3 className="text-lg font-semibold mb-3">Contact</h3>
      <p className="text-gray-400">📍 Pune, Maharashtra</p>
      <p className="text-gray-400">📞 +91 9874653257</p>
      <p className="text-gray-400">✉ info@harishtravels.com</p>
    </div>

  </div>

  {/* Bottom Bar */}
  <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
    <p>© 2026 Harish Travels. All rights reserved.</p>

    {/* Social Icons (simple text version) */}
    <div className="mt-2 space-x-4">
      <span className="hover:text-white cursor-pointer">Facebook</span>
      <span className="hover:text-white cursor-pointer">Instagram</span>
      <span className="hover:text-white cursor-pointer">WhatsApp</span>
    </div>
  </div>
</footer>
  );
}

export default Footer;



{/* <footer className="text-center p-5 bg-gray-900 text-white">
      © 2026 Harish Tours and Travels
    </footer> */}