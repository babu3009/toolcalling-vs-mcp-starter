import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "weather-mcp-node", version: "1.0.0" });

server.registerTool(
  "get_weather",
  {
    title: "Weather Tool",
    description: "Get current weather for a city (demo stub).",
    inputSchema: {
      city: z.string(),
      unit: z.string().optional()
    }
  },
  async ({ city, unit }) => {
    const tempC = 28;
    const u = (unit ?? "celsius").toLowerCase();

    const payload =
      u.startsWith("f")
        ? { city, temp_f: Math.round(((tempC * 9) / 5 + 32) * 10) / 10, condition: "Partly cloudy" }
        : { city, temp_c: tempC, condition: "Partly cloudy" };

    // For stdio MCP servers: do not write to stdout (avoid console.log)
    return { content: [{ type: "text", text: JSON.stringify(payload) }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
