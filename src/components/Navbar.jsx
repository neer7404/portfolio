import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 bg-white text-black">
      <h1 className="text-xl font-bold italic">नीर</h1>
      <div className="space-x-8 text-l ">
        <Link  className="hover:font-bold" to="/">Home</Link>
        <Link  className="hover:font-bold" to="/about">About</Link>
        <Link  className="hover:font-bold" to="/services">Services</Link>
        <Link  className="hover:font-bold" to="/projects">Projects</Link>
        <Link  className="hover:font-bold" to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
