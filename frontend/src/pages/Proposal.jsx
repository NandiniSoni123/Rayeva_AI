import { useState, useEffect } from "react";
import { getProposals, createProposal } from "../services/api";

export default function Proposal() {
  const [company, setCompany] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");

  const [result, setResult] = useState(null);
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    getProposals().then((data) => setProposals(data));
  }, []);

  const generateProposal = async () => {
    const payload = {
      company,
      product,
      quantity,
    };

    const aiResponse = await createProposal(payload);

    setResult(aiResponse);

    const updated = await getProposals();
    setProposals(updated);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">AI B2B Proposal Generator</h1>

      <div className="grid grid-cols-2 gap-8">
        
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Proposal Details</h2>

          <input
            type="text"
            placeholder="Company Name"
            className="w-full border p-3 rounded mb-4"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Product Type"
            className="w-full border p-3 rounded mb-4"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
          />

          <input
            type="number"
            placeholder="Quantity"
            className="w-full border p-3 rounded mb-4"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <button
            onClick={generateProposal}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Generate Proposal
          </button>
        </div>


        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">AI Generated Proposal</h2>

          {!result && (
            <p className="text-gray-400">AI proposal will appear here...</p>
          )}

          {result && (
            <div className="space-y-6">
              

              <div>
                <p className="text-gray-500 text-sm">Suggested Product Mix</p>

                {result?.productMix?.map((p, i) => (
                  <div key={i} className="border p-3 rounded mb-2">
                    <p className="font-semibold">{p.product}</p>

                    <p className="text-sm text-gray-500">
                      Quantity: {p.quantity}
                    </p>

                    <p className="text-sm">{p.description}</p>
                  </div>
                ))}
              </div>

             

              <div>
                <p className="text-gray-500 text-sm">Budget Allocation</p>

                {Object.entries(result?.budgetAllocation || {}).map(
                  ([key, val]) => (
                    <p key={key}>
                      {key} : {val}
                    </p>
                  ),
                )}
              </div>
             

              <div>
                <p className="text-gray-500 text-sm mb-2">Cost Breakdown</p>

                <table className="w-full text-sm border">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-2">Product</th>
                      <th className="p-2">Qty</th>
                      <th className="p-2">Unit Cost</th>
                      <th className="p-2">Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {result?.costBreakdown?.map((c, i) => (
                      <tr key={i} className="text-center border-t">
                        <td className="p-2">{c.product}</td>
                        <td className="p-2">{c.qty}</td>
                        <td className="p-2">{c.unitCost}</td>
                        <td className="p-2">{c.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            

              <div>
                <p className="text-gray-500 text-sm">Impact Summary</p>

                <p className="font-semibold">{result.impactSummary}</p>
              </div>

             

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-green-50 p-3 rounded">
                  <p className="text-sm text-gray-500">Estimated Cost</p>
                  <p className="font-bold">{result.cost}</p>
                </div>

                <div className="bg-green-50 p-3 rounded">
                  <p className="text-sm text-gray-500">Plastic Saved</p>
                  <p className="font-bold">{result.plastic_saved}</p>
                </div>

                <div className="bg-green-50 p-3 rounded">
                  <p className="text-sm text-gray-500">Carbon Reduced</p>
                  <p className="font-bold">{result.carbon_reduction}</p>
                </div>
              </div>

          

              <pre className="bg-gray-100 p-4 rounded text-xs mt-4">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>

     

      <div className="space-y-4 mt-8">
        {proposals.map((p) => (
          <div key={p._id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{p.company}</h3>

            <p className="text-sm text-gray-500">Status: {p.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
