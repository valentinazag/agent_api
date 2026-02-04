import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { toolInstance } from "../../agent_api/src/utils/tools.ts";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { MemorySaver } from "@langchain/langgraph";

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
    
});

export default agent;