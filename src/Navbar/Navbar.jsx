import { useLocation, NavLink } from "react-router-dom";

const navItems = [
  { name: "About", path: "/about" },
  { name: "Research", path: "/research" },
  { name: "Publications", path: "/publications" },
  { name: "Courses", path: "/e-materials" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const location = useLocation();

  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-700 fixed top-0 w-full shadow-md z-50">
      <div className="max-w-full mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Left side - Name */}
          <h1 className="text-2xl font-bold text-white tracking-wide">
            Dr. Jogendra Singh Rana
          </h1>

          {/* Right side - nav links */}
          <ul className="flex gap-10 text-gray-200 font-medium text-lg">
            {navItems.map((item) => (
              <li key={item.name}>
                {item.name === "Research" && location.pathname === "/about" ? (
                  <button
                    onClick={() => handleScroll("research")}
                    className="transition-all duration-200 hover:text-cyan-300"
                  >
                    {item.name}
                  </button>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `transition-all duration-200 hover:text-cyan-300 ${
                        isActive
                          ? "border-b-2 border-cyan-400 pb-1 text-cyan-300"
                          : ""
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
