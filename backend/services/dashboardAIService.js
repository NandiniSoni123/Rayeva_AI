const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

exports.generateDashboardInsights = async (data) => {

  const prompt = `
You are an AI sustainability analyst.

Analyze this business data:

Total Products: ${data.totalProducts}
Active Proposals: ${data.activeProposals}
Plastic Saved: ${data.plasticSaved}
Carbon Avoided: ${data.carbonAvoided}

Return JSON:

{
 "aiSummary":"short insight about sustainability progress",
 "riskAlert":"any sustainability risk",
 "growthSuggestion":"how company can improve impact"
}

Return only JSON.
`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.1-8b-instant"
  });

  const text = completion.choices[0].message.content;

  try {
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}") + 1;
    const json = text.slice(jsonStart, jsonEnd);

    return JSON.parse(json);

  } catch {

    return {
      aiSummary: "AI insight unavailable",
      riskAlert: "No risk detected",
      growthSuggestion: "Increase sustainable product offerings"
    };

  }
};