import OpenAI from 'openai';
import {writeFileSync} from "fs";
import dotenv from 'dotenv';
dotenv.config();

const client = new OpenAI({apiKey: process.env.OPEN_AI_KEY});

async function main() {
    const response = await client.images.generate({
        model: 'gpt-image-1',
        prompt: 'Generate an image of a cat on a bus',
       // size: '512x512',
        n: 1,
    });
    console.log('Response ', response);

    const rawImage = response.data[0].b64_json;
    const path = './generatedImg.png';
    const buffer = Buffer.from(rawImage, 'base64');

    writeFileSync(path, buffer);

    console.log("Generated image path is "+ path);    

}

main();