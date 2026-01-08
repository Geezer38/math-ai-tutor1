import OpenAI from "openai";

const openai = new OpenAI({
apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req, res) {
const { topic } = req.body;

const prompt = `
You are a patient math tutor for ALL grades.
Teach "${topic}" step-by-step.
Start simple, build up.
Give examples, memory tips, and 2 practice problems with answers.
`;

const response = await openai.chat.completions.create({
model: "gpt-4o-mini",
messages: [{ role: "user", content: prompt }],
temperature: 0.7
});

res.json({
answer: response.choices[0].message.content
});
}