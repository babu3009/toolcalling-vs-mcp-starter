import "dotenv/config";
import OpenAI from "openai";

const MODEL = process.env.OPENAI_MODEL || "replace_me";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function getWeather(city) {
  // Demo stub. Replace with real API call in production.
  return { city, temp_c: 28, condition: "Partly cloudy" };
}

const tools = [
  {
    type: "function",
    name: "get_weather",
    description: "Get current weather for a city.",
    parameters: {
      type: "object",
      properties: {
        city: { type: "string", description: "City name, e.g., Bengaluru" }
      },
      required: ["city"]
    }
  }
];

if (MODEL === "replace_me") {
  throw new Error("Please set OPENAI_MODEL in .env to a model you have access to.");
}

const input = [{ role: "user", content: "What is the weather in Bengaluru today?" }];

// 1) Ask model with tools
let resp = await openai.responses.create({ model: MODEL, tools, input });

// IMPORTANT: add response.output back into the running input list
input.push(...resp.output);

// 2) Execute tool calls
for (const item of resp.output) {
  if (item.type === "function_call" && item.name === "get_weather") {
    const args = JSON.parse(item.arguments);
    const result = getWeather(args.city);

    // 3) Provide tool output back with call_id
    input.push({
      type: "function_call_output",
      call_id: item.call_id,
      output: JSON.stringify(result)
    });
  }
}

// 4) Ask model again for final response
const final = await openai.responses.create({ model: MODEL, tools, input });
console.log(final.output_text);
