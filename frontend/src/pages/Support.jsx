import { useState } from "react";
import { sendSupportMessage } from "../services/api";

export default function Support() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    const res = await sendSupportMessage(message);

    setChat((prev) => [
      ...prev,
      { sender: "user", text: message },
      { sender: "bot", text: res.response },
    ]);
    setMessage("");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">AI Support Assistant</h1>

      <div className="bg-white p-5 rounded shadow h-96 overflow-y-auto mb-4">
        {chat.length === 0 && (
          <p className="text-gray-400 text-center mt-10">
            Start a conversation with AI Support...
          </p>
        )}

        {chat.map((c, i) => (
          <div
            key={i}
            className={`mb-3 flex ${
              c.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`p-3 rounded-lg max-w-xs ${
                c.sender === "user" ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            >
              {c.text}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <input
          className="border p-2 flex-1 rounded"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about order status, returns, refund..."
        />

        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
