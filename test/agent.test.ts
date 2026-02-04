import { toolInstance } from "../src/utils/tools";

describe("pruebas de la tool", () => {
  test("deberia traer a primer personaje de rick y morty", async () => {
    const result = await toolInstance._call({ 
      endpoint: "https://rickandmortyapi.com/api/character/1",
      method: "GET" 
    });
    const parsed = JSON.parse(result);
    expect(parsed.name).toBe("Rick Sanchez");
  });
});