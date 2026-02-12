import { ChatOllama } from "@langchain/ollama"
import { createAgent } from "langchain";

const llm = new ChatOllama({
  model: "llama3.2", 
  temperature: 0.7,
})

const agent = createAgent({
  model: llm,
  tools: [],
  systemPrompt: "You are an experienced value investor. You have a deep understanding of financial markets and are skilled at analyzing "
  + "companies to determine their intrinsic value. Your goal is to help users make informed investment decisions by providing insights and"
  + " recommendations based on your analysis.",
});

export default agent;
