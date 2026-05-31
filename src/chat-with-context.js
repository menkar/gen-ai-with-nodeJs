import OpenAI from "openai";
import dotenv from 'dotenv';

dotenv.config();

const client = new OpenAI({apiKey: process.env.OPEN_AI_KEY});

const context = [
    {
        role: "System",
        content: "Keep answer short and simple"
    }
];

async function aiAnswer(q) {
    context.push({ role: "user", content:  q});
    const response = await client.responses.create({
        model: "gpt-4o-mini",
        input: context
    });

    context.push({role: "assistant", content: response.output_text});
    console.log("Context : ", context);
    console.log(response.output_text);
}

process.stdout.write("Ask your question : ");
process.stdin.on("data", (data) => {
    const que = data.toString().trim();
    aiAnswer();
});
