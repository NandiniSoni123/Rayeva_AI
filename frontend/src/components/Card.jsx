export default function Card({ title, description }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

      <h2 className="text-lg font-semibold mb-2">
        {title}
      </h2>

      <p className="text-gray-500 text-sm mb-4">
        {description}
      </p>

      <button className="text-green-600 font-medium">
        Open Module →
      </button>

    </div>
  );
}