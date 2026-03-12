const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

exports.generateAIProposal = async (data) => {

  const prompt = `
You are a sustainability consultant.

Company: ${data.company}
Product: ${data.product}
Quantity: ${data.quantity}

Return ONLY valid JSON in this exact structure:

{
 "productMix":[
  {
   "product":"string",
   "quantity":number,
   "description":"string"
  }
 ],
 "budgetAllocation":{
   "Manufacturing":number,
   "Packaging":number,
   "Logistics":number
 },
 "costBreakdown":[
  {
   "product":"string",
   "qty":number,
   "unitCost":number,
   "total":number
  }
 ],
 "impactSummary":"string"
}

IMPORTANT:
- Keys MUST be in double quotes
- Return ONLY JSON
`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.1-8b-instant"
  });

  const text = completion.choices[0].message.content;

  try {

    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}") + 1;

    const jsonString = text.slice(jsonStart, jsonEnd);

    return JSON.parse(jsonString);

  } catch (error) {

    console.log("AI PARSE ERROR:", text);

    return {
      productMix: [],
      budgetAllocation: {},
      costBreakdown: [],
      impactSummary: "AI generated summary unavailable"
    };

  }
};