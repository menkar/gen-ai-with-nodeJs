import dotenv from 'dotenv';
import { OpenAI } from 'openai';

dotenv.config();

const OPEN_AI_KEY = process.env.OPEN_AI_KEY;

if (!OPEN_AI_KEY) {
    throw new Error('Missing OPEN_AI_KEY in environment variables. Add it to your .env file.');
}

const client = new OpenAI({ apiKey: OPEN_AI_KEY });

const response = await client.responses.create({
    input: [{
        role: 'system', content: 'Give result in concise manner. Do not explain the answer.',
        role: 'user', content: 'Tell me best color',
        role: 'assistant', content: 'The best color is subjective and can vary based on personal preference and context.',
        role: 'developer', content: 'What is coding.'
    }],
    model: 'gpt-4o-mini'
});

console.log(response.output_text);
