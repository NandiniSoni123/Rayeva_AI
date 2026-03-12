const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const generateTags = async (description) => {
  try {

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You analyze eco-friendly products and classify them."
        },
        {
          role: "user",
          content: `Analyze this product and return structured JSON only.

Product: ${description}

Return JSON with:

- category (main category)
- subCategory
- tags (5 to 10 SEO tags)
- sustainabilityFilters (examples: plastic-free, compostable, vegan, recycled)

Return ONLY JSON in this format:

{
 "category": "string",
 "subCategory": "string",
 "tags": ["tag1","tag2","tag3","tag4","tag5"],
 "sustainabilityFilters": ["filter1","filter2","filter3"]
}
 Do not include explanations. Only JSON.`
        }
      ]
    });

    const text = response.choices[0].message.content;

    return JSON.parse(text);

  } catch (error) {

    console.log("AI Error:", error.message);

    return {
      category: "Eco Product",
      subCategory: "General",
      tags: ["sustainable","eco-friendly","green","biodegradable","reusable"],
      sustainabilityFilters: ["recyclable","plastic-free"]
    };

  }
};

module.exports = { generateTags };