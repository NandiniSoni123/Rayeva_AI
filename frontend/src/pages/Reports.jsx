import { useEffect, useState } from "react";
import { getReports } from "../services/api";

export default function Reports() {

  const [reports, setReports] = useState([]);

  useEffect(() => {
    getReports().then(data => setReports(data));
  }, []);

 
  const totalPlastic = reports.reduce(
    (sum, r) => sum + (r.plasticSaved || 0),
    0
  );

  const totalCarbon = reports.reduce(
    (sum, r) => sum + (r.carbonAvoided || 0),
    0
  );

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-6">
        AI Impact Reports
      </h1>

      

      <div className="grid grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Plastic Saved</p>
          <h2 className="text-3xl font-bold text-green-600">
            {totalPlastic.toFixed(2)} kg
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Carbon Avoided</p>
          <h2 className="text-3xl font-bold text-blue-600">
            {totalCarbon.toFixed(2)} kg CO₂
          </h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Sustainable Orders</p>
          <h2 className="text-3xl font-bold text-purple-600">
            {reports.length}
          </h2>
        </div>

      </div>



      <h2 className="text-xl font-semibold mb-4">
        AI Generated Sustainability Insights
      </h2>


      

      {reports.map((r) => (

        <div
          key={r._id}
          className="bg-white p-6 rounded-lg shadow mb-6"
        >

          <h3 className="font-semibold mb-2">
            Proposal ID: {r.proposalId}
          </h3>

          <p>
            🌱 Plastic Saved: {r.plasticSaved} kg
          </p>

          <p>
            🌍 Carbon Avoided: {r.carbonAvoided} kg CO₂
          </p>

          <p className="text-gray-600 mt-3">
            {r.impactStatement}
          </p>

        

          <div className="mt-4">

            <p className="text-sm text-gray-500 mb-1">
              Plastic Reduction Impact
            </p>

            <div className="w-full bg-gray-200 h-3 rounded">

              <div
                className="bg-green-500 h-3 rounded"
                style={{ width: "70%" }}
              ></div>

            </div>

          </div>

          <div className="mt-3">

            <p className="text-sm text-gray-500 mb-1">
              Carbon Reduction Impact
            </p>

            <div className="w-full bg-gray-200 h-3 rounded">

              <div
                className="bg-blue-500 h-3 rounded"
                style={{ width: "60%" }}
              ></div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}