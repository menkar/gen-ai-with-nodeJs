import OpenAi from 'openai';
import dotenv from 'dotenv';
dotenv.config();

const client  = new OpenAi({apiKey: process.env.OPEN_AI_KEY});


async function aiAnswer(que) {
    const response = await client.responses.create({
        model: "gpt-4o-mini",
        input: que
    });

    console.log(response.output_text);

}

process.stdout.write("Ask your question : ");
process.stdin.on("data", (data) => {
   // console.log(data.toString().trim());
    const que = data.toString().trim();

    if (que === 'exit') {
        process.exit();
    } else {
         aiAnswer(que);
    }   
});

