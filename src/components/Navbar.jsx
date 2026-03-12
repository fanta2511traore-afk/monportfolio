import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">Mon Portfolio</h1>
      <div className="space-x-4">
        <Link className="hover:text-gray-200 transition" to="/">Accueil</Link>
        <Link className="hover:text-gray-200 transition" to="/about">À propos</Link>
        <Link className="hover:text-gray-200 transition" to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;