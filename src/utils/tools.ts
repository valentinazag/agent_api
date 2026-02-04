import { StructuredTool } from "@langchain/core/tools";
import axios from "axios";
import z from "zod";

class APITool extends StructuredTool {
  schema = z.object({
    endpoint: z.url().describe("The API endpoint to fetch data from"),
    method: z.enum(["GET"]).describe("The http method to use"),
  });
  name = "api_tool";
  description = "API call";

  async _call(input: { endpoint: string; method: "GET" }) {
    try {
      const response = await axios.get(input.endpoint, {
        timeout: 5000,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      });
      const data = JSON.stringify(response.data);
      return data;
    } catch (error: any) {
      console.error("Axios's error:", error.message);
      return JSON.stringify({ error: "Failed to fetch data" });
    }
  }
}
export const toolInstance = new APITool();
