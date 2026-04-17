
function Navbar({ scrollToSection }) {
  return (
    <nav className="flex flex-col md:flex-row justify-between items-center p-5 shadow-md sticky top-0 bg-white z-50 gap-3 md:gap-0">
      <div className="flex items-center gap-3">
        <img
          src="https://cdn.vectorstock.com/i/1000v/26/84/initial-letter-h-travel-logo-design-vector-38962684.jpg"
          alt="logo"
          className="h-10 w-10 object-cover rounded-full"
        />
        <h1 className="text-2xl font-bold">Harish Tours and Travels</h1>
      </div>

      <ul className="flex flex-wrap justify-center md:gap-6 gap-3 text-sm cursor-pointer">
        <li onClick={() => scrollToSection("home")} className="hover:text-blue-600">Home</li>
        <li onClick={() => scrollToSection("about")} className="hover:text-blue-600">About</li>
        <li onClick={() => scrollToSection("services")} className="hover:text-blue-600">Services</li>
        <li onClick={() => scrollToSection("contact")} className="hover:text-blue-600">Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;