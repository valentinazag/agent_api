import agent from "../agent_api/src/agent.ts";

async function runAgent() {
  try {
    console.log("starting the agent");
    const inputs = {
      messages: [
        {
          role: "user",
          content:
            "Hello! Who are the nominees for best picture at the 2026 oscars?",
        },
      ],
    };

    const config = { configurable: { thread_id: "test_1234" } };
    const result = await agent.invoke(inputs, config);

    const lastMessage = result.messages[result.messages.length - 1];
    console.log("\n Agent's response: ", lastMessage.content);
  } catch (error: any) {
    if (error.status === 429 || error.message?.includes("429")) {
      console.error(
        "\nNo more tokens per minute to use, they will reset on 60 seconds",
      );
    } else {
      console.error("\nError", error);
    }
  }
}
runAgent();
