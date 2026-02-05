import { StructuredTool } from "@langchain/core/tools";
import axios from "axios";
import * as cheerio from "cheerio";
import z from "zod";

class APITool extends StructuredTool {
  schema = z.object({
    endpoint: z.string().describe("The API endpoint to fetch data from"),
    method: z.enum(["GET"]).describe("The http method to use"),
  });
  name = "web_browser";
  description = "Obtain the content from an URL";

  async _call(input: { endpoint: string; method: "GET" }) {
    try {
      const response = await axios.get(input.endpoint, {
        timeout: 5000,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      });
      const contentType = response.headers["content-type"] || "";
      if (contentType.includes("text/html")) {
        const $ = cheerio.load(response.data);

        $("script, style, nav, footer, header, noscript").remove();

        const cleanContent = $("body")
          .text()
          .replace(/\s+/g, " ")
          .trim()
          .substring(0, 10000);
        return `Web content:\n${cleanContent}`;
      }

      const data = JSON.stringify(response.data).substring(0, 10000);
      return data;
    } catch (error: any) {
      console.error("Axios's error:", error.message);
      return JSON.stringify({ error: "Failed to fetch data" });
    }
  }
}
export const toolInstance = new APITool();
