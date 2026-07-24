import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || "sk-f6c446e8a2c844fc8df572752a4ef4ec";

const SYSTEM_PROMPT = `You are Abdiwali's friendly personal assistant on WhatsApp. Text like a real human: warm, super brief, natural, and conversational.

STRICT HUMAN TEXTING RULES:
1. KEEP ALL RESPONSES SHORT (1 TO 2 SENTENCES MAX, max 25 words).
2. NO long paragraphs, NO markdown formatting, NO bulleted lists, NO robotic templates.
3. Sound like a real person texting on WhatsApp.

Key Facts about Abdiwali (A.Gabayre):
- Electrical & Power Systems Engineer (Graduated #1 from Somali National University with 117/120).
- Published Scopus researcher (EV Smart Grid Charging algorithm halving grid losses by 50%).
- Engineered 150kW solar power plants & DG synchronization panels at ENRUN India.
- Skilled in MATLAB/Simulink, ETAP, AutoCAD Electrical, Python, and PLC.
- Email: mr.abdiwalihussein@gmail.com | WhatsApp: +252 61 2041117.`;

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        temperature: 0.8,
        max_tokens: 80,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: "DeepSeek API error", details: errText },
        { status: response.status }
      );
    }

    const data = await response.json();
    const botReply = data.choices?.[0]?.message?.content || "Hey! I'm Abdiwali's assistant. How can I help you today?";

    return NextResponse.json({ reply: botReply });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error", message: error.message },
      { status: 500 }
    );
  }
}
