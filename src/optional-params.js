import { OpenAI } from "openai";
import dotenv from 'dotenv';
dotenv.config();


const client = new OpenAI({apiKey: process.env.OPEN_AI_KEY});

const prompt = "What is development";

const response = await client.responses.create({
    input: [{
        role: "user", content: prompt
    }],
    model: "gpt-4o-mini",
    //temperature: 0
    //max_output_tokens: 20,
    store: true
})

const oldResp = await client.responses.retrieve("Id");
console.log(oldResp);

console.log(response.output_text);