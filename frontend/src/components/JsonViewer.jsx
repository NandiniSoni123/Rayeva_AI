export default function JsonViewer({ data }) {
  return (
    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}