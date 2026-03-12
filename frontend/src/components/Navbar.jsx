import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="w-full bg-gradient-to-r from-green-900 to-green-600 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold">Rayeva AI Systems</h1>

      <div className="flex gap-8 font-medium">
        <Link to="/" className="hover:text-green-200">
          Dashboard
        </Link>
        <Link to="/auto-category" className="hover:text-green-200">
          Auto Category
        </Link>
        <Link to="/proposal" className="hover:text-green-200">
          Proposal Generator
        </Link>
        <Link to="/reports" className="hover:text-green-200">
          Reports
        </Link>
        <Link to="/support" className="hover:text-green-200">
          Support
        </Link>
      </div>
    </div>
  );
}
