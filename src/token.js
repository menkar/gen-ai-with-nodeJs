import dotenv from 'dotenv';
import { OpenAI } from 'openai';
import {encoding_for_model} from 'tiktoken';

dotenv.config();


const OPEN_AI_KEY = process.env.OPEN_AI_KEY;

if (!OPEN_AI_KEY) {
    throw new Error('Missing OPEN_AI_KEY in environment variables. Add it to your .env file.');
}

const client = new OpenAI({ apiKey: OPEN_AI_KEY });

const prompt = 'What is the coding and provid examples?';
const model = 'gpt-4o-mini';


const response = await client.responses.create({
    input: [{
        role: 'user', content: prompt,
    }],
    model
});

function calculateToken() {
    const encoder = encoding_for_model(model);
    const tokenData = encoder.encode(prompt);
    console.log("Token Data : ", tokenData);
}

calculateToken();

console.log(response.output_text);