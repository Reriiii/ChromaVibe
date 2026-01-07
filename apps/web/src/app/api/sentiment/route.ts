import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });

const SYSTEM_PROMPT = `
Analyze the sentiment of the text. 
Return ONLY valid JSON:
{
  "label": "joy" | "anger" | "sadness" | "fear" | "neutral",
  "score": number (0.0 - 1.0),
  "hexColor": string (hex code)
}
Color mapping: joy=#10B981, anger=#EF4444, sadness=#3B82F6, fear=#8B5CF6, neutral=#6B7280
`;

export async function POST(req: Request) {
  try {
    const { text } = await req.json(); // Chỉ nhận text, không cần history

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo-1106",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: text }
      ],
      temperature: 0, // Cần độ chính xác, không cần sáng tạo
    });

    const sentiment = JSON.parse(completion.choices[0]?.message?.content || "{}");
    
    // Fallback nếu AI trả về lỗi
    if (!sentiment.label) {
        return NextResponse.json({ label: "neutral", score: 1, hexColor: "#6B7280" });
    }

    return NextResponse.json(sentiment);

  } catch (error) {
    console.error("Sentiment Error:", error);
    return NextResponse.json({ label: "neutral", score: 1, hexColor: "#6B7280" });
  }
}