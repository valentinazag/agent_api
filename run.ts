import agent from "../agent_api/src/agent.ts";

async function runAgent() {
    try {
        console.log("agente iniciado");
        
       const inputs = {
    messages: [{ 
        role: "user", 
        content: "hola!" 
    }],
};
        // thread_id para memory saver
        const config = { configurable: { thread_id: "test_8973" } };

        const result = await agent.invoke(inputs, config);

        // muestra ultimo mensaje de memoria
        const lastMessage = result.messages[result.messages.length - 1];
        console.log("\nrespuesta del agente: ");
        console.log(lastMessage.content);

    } catch (error: any) {
        if (error.status === 429 || error.message?.includes("429")) {
            console.error("\n espera, en un minuto intenta otra vez");
        } else {
            console.error("\nerror", error);
    
        }
    }
}
runAgent();