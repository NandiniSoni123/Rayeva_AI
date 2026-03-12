import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import AutoCategory from "./pages/AutoCategory";
import Proposal from "./pages/Proposal";
import Reports from "./pages/Reports";
import Support from "./pages/Support";
import Activity from "./pages/Activity";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar />

        <div className="flex-1 bg-gray-100 min-h-screen">
          <Header />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/auto-category" element={<AutoCategory />} />
            <Route path="/proposal" element={<Proposal />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/support" element={<Support />} />
            <Route path="/activity" element={<Activity />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

