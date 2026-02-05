# Notes for learning

## for local testing we comment this line on .env, .env.example, etc for when Langsmith isn´t available:
LANGSMITH_TRACING_V2=true 

## we use thread_id for the Memory Saver
const config = { configurable: { thread_id: "thread name" } };

## 'User-Agent' simulates a web browser so the services can identify the app 
const response = await axios.get(input.endpoint, 
{
    timeout: 5000,
    headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}});


## cheerios to clean the content and dont waste tokens
 const contentType = response.headers["content-type"] || "";
      if (contentType.includes("text/html")) {
        const $ = cheerio.load(response.data);

        $("script, style, nav, footer, header, noscript").remove();

        const cleanContent = $("body")
          .text()
          .replace(/\s+/g, " ")
          .trim()
          .substring(0, 10000);
        return `Contenido de la web:\n${cleanContent}`;
}

## import form the sdk, but it should be builds
import { Client } from "https://esm.sh/@langchain/langgraph-sdk";


## Steps to connect to the agent on chat.hmtl
1) if the thread doesnt exist, we crate one for the conversation
    
const thread = await client.threads.create();
currentThread = thread.thread_id;

2) call the agent and send the message

const result = await client.runs.wait(currentThread, "default", {
input: { messages: [{ role: "user", content: text }] }
});

3) show the agents resposne

const agentMessage = result.messages[result.messages.length - 1].content;
chatDiv.innerHTML += `<div class="msg agent"><b>agent:</b> ${agentMessage}</div>`;
chatDiv.scrollTop = chatDiv.scrollHeight;