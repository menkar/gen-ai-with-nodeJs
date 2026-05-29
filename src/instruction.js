import dotenv from 'dotenv';
import { OpenAI } from 'openai';

dotenv.config();

const OPEN_AI_KEY = process.env.OPEN_AI_KEY;

if (!OPEN_AI_KEY) {
    throw new Error('Missing OPEN_AI_KEY in environment variables. Add it to your .env file.');
}

const client = new OpenAI({ apiKey: OPEN_AI_KEY });

const response = await client.responses.create({
    instructions: " Give result in concise manner. Do not explain the answer.",
    input: 'Tell me best color',
    model: 'gpt-4o-mini'
});

console.log(response.output_text);
