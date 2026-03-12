import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-green-900 text-white flex flex-col p-6">
      <h1 className="text-2xl font-bold mb-10">Rayeva</h1>

      <nav className="flex flex-col gap-6">
        <Link to="/" className="hover:bg-green-700 p-2 rounded">
          Dashboard
        </Link>

        <Link to="/auto-category" className="hover:bg-green-700 p-2 rounded">
          Catalog
        </Link>

        <Link to="/proposal" className="hover:bg-green-700 p-2 rounded">
          Proposals
        </Link>

        <Link
          to="/reports"
          className="hover:bg-green-700 p-2 rounded cursor-pointer"
        >
          Reports
        </Link>

        <Link
          to="/support"
          className="hover:bg-green-700 p-2 rounded cursor-pointer"
        >
          Support
        </Link>
      </nav>
    </div>
  );
}
