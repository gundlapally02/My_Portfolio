export default function Navbar({ scrollToSection }) {
  return (
    <nav className="w-full flex justify-end gap-10 p-6 text-gray-300 text-lg">
      
      <button onClick={() => scrollToSection("home")} className="hover:text-white transition">
        Home
      </button>

      <button onClick={() => scrollToSection("projects")} className="hover:text-white transition">
        Projects
      </button>

      <button onClick={() => scrollToSection("skills")} className="hover:text-white transition">
        Skills
      </button>

      <button onClick={() => scrollToSection("resume")} className="hover:text-white transition">
        Resume
      </button>

      <button onClick={() => scrollToSection("contact")} className="hover:text-white transition">
        Contact
      </button>

    </nav>
  );
}
