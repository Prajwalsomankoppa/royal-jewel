import { GoogleGenAI, Type, Schema } from "@google/genai";
import { MESSY_SALES_DATA } from "../constants";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.warn(
    "⚠️ VITE_GEMINI_API_KEY is not set in your .env.local file. " +
    "The AI analysis feature will not work until you add it."
  );
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const analyzeSalesData = async (startDate?: string, endDate?: string) => {
  const modelId = "gemini-2.5-flash";

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      summary: {
        type: Type.STRING,
        description: "A textual summary of the sales trends, data cleaning process, and any filtering applied.",
      },
      salesTrend: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Time period or Product Name" },
            sales: { type: Type.NUMBER, description: "Count of sales" },
            revenue: { type: Type.NUMBER, description: "Total revenue" },
          },
          required: ["name", "sales", "revenue"],
        },
        description: "Cleaned sales data aggregated for trend analysis.",
      },
      salesByCategory: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Category name (e.g., Necklace, Rings)" },
            value: { type: Type.NUMBER, description: "Total revenue for this category" }
          },
          required: ["name", "value"]
        },
        description: "Aggregated sales revenue by product category."
      },
      salesByRegion: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            region: { type: Type.STRING, description: "Region name (e.g., North, South, Mumbai)" },
            sales: { type: Type.NUMBER, description: "Total revenue for this region" }
          },
          required: ["region", "sales"]
        },
        description: "Aggregated sales revenue by region or location."
      },
      recommendation: {
        type: Type.STRING,
        description: "Business advice based on the filtered data.",
      },
    },
    required: ["summary", "salesTrend", "salesByCategory", "salesByRegion", "recommendation"],
  };

  const prompt = `
    I have some raw, messy sales data from my jewelry store. 
    Please act as a Data Engineer and Business Analyst.
    
    1. Clean the following data (standardize keys, remove garbage, parse numbers).
       - Note: Location keys might be 'region', 'loc', 'city', 'zone', etc. Standardize them into broad regions (North, South, East, West) or major cities.
    2. Filter the data if a date range is provided:
       - Start Date: ${startDate || 'None'}
       - End Date: ${endDate || 'None'}
       - If no date is provided, analyze all data.
    3. Aggregate sales:
       - By Product/Date for the salesTrend chart.
       - By Category (infer category from price or product ID hints if needed).
       - By Region.
    4. Provide a business recommendation based on the filtered view.

    Raw Data: ${JSON.stringify(MESSY_SALES_DATA)}
  `;

  try {
    if (!ai) {
      throw new Error("Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.");
    }
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};