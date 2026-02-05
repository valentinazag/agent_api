import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { MemorySaver } from "@langchain/langgraph";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { toolInstance } from "../../agent_api/src/utils/tools.ts";

const apiKey = process.env.GOOGLE_GENAI_API_KEY;

const model = new ChatGoogleGenerativeAI({
  model: "gemini-flash-latest",
  temperature: 0.7,
  apiKey,
  maxRetries: 0,
});

const checkpointer = new MemorySaver();

const agent = createReactAgent({
  llm: model,
  tools: [toolInstance],
  checkpointSaver: checkpointer,
  stateModifier: "You are a helpful assistant.",
});

export default agent;
