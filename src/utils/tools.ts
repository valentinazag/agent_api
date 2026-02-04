import z from "zod"
import { StructuredTool } from "@langchain/core/tools";
import axios from "axios";


class APITool extends StructuredTool{
    schema= z.object({
        endpoint: z.url().describe("the api endpoint to fetchdata from"),
        method: z.enum(["GET"]).describe("the http method to use")
    })
    name = "api_tool";
    description="api call";

    async _call(input:{endpoint:string; method: "GET"}){
    console.log("input recibido en la tool:", input);
    try {
        const response = await axios.get(input.endpoint, {
            timeout: 5000, // Si en 5 segundos no responde, para proceso
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' //simulo navegador
            }});
        const data = JSON.stringify(response.data);
        console.log("datos obtenidos, primeros 100 caracteres):", data.substring(0, 100));
        return data;
    } catch (error:any) {
        console.error("error en Axios:", error.message);
        return JSON.stringify({ error: "failed to fetch data" });
    }
}
}

export const toolInstance = new APITool();