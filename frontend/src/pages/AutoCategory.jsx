import { useState, useEffect } from "react";
import { getProducts, createProduct } from "../services/api";

export default function AutoCategory() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [result, setResult] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);

  const generateTags = async () => {
    const productData = {
      name,
      description: desc,
    };

    const data = await createProduct(productData);

    // AI output set
    setResult({
      category: data.category,
      subCategory: data.subCategory,
      tags: data.tags,
      sustainabilityFilters: data.sustainabilityFilters,
      confidence: "AI Generated",
    });

    const updatedProducts = await getProducts();
    setProducts(updatedProducts);

    
    setName("");
    setDesc("");
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
    });

    const updatedProducts = await getProducts();
    setProducts(updatedProducts);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">
        AI Auto Category & Tag Generator
      </h1>

      <div className="grid grid-cols-2 gap-8">
      
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Product Details</h2>

          <input
            type="text"
            placeholder="Product Name"
            className="w-full border p-3 rounded mb-4"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Product Description"
            className="w-full border p-3 rounded mb-4"
            rows="4"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <button
            type="button"
            onClick={generateTags}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Generate AI Tags
          </button>
        </div>

  
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-4">AI Output</h2>

          {!result && (
            <p className="text-gray-400">AI results will appear here...</p>
          )}

          {result && (
            <div className="space-y-4">
              {/* Category */}
              <div>
                <p className="text-gray-500 text-sm">Category</p>
                <p className="font-semibold">{result.category}</p>
              </div>

              {/* SubCategory */}
              <div>
                <p className="text-gray-500 text-sm">Sub Category</p>
                <p className="font-semibold">{result.subCategory}</p>
              </div>

              {/* Tags */}
              <div>
                <p className="text-gray-500 text-sm">Tags</p>
                <div className="flex gap-2 flex-wrap mt-1">
                  {result.tags?.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sustainability Filters */}
              <div>
                <p className="text-gray-500 text-sm">Sustainability Filters</p>

                <div className="flex gap-2 flex-wrap mt-1">
                  {result.sustainabilityFilters?.map((filter, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                      {filter}
                    </span>
                  ))}
                </div>
              </div>

              {/* Confidence */}
              <div>
                <p className="text-gray-500 text-sm">Confidence</p>
                <p className="font-semibold">{result.confidence}</p>
              </div>

              {/* JSON Preview */}
              <pre className="bg-gray-100 p-4 rounded text-xs mt-4 overflow-auto">
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* PRODUCT LIST */}
      <div className="grid grid-cols-3 gap-6 mt-8">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white p-4 rounded shadow relative"
          >
            <button
              onClick={() => deleteProduct(product._id)}
              className="absolute top-2 right-2 text-red-500 font-bold"
            >
              ✕
            </button>

            <h3 className="font-semibold">{product.name}</h3>

            <p className="text-sm text-gray-500">
              Category: {product.category}
            </p>

            <p className="text-sm text-gray-500">
              Sub Category: {product.subCategory}
            </p>

            <p className="text-sm text-gray-500">
              Tags: {product.tags?.join(", ")}
            </p>

            <p className="text-sm text-gray-500">
              Filters: {product.sustainabilityFilters?.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
