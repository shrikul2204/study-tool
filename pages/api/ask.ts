import fs from "fs";
import path from "path";
import type { NextApiRequest, NextApiResponse } from "next";
import { GoogleGenerativeAI } from "@google/generative-ai";

type AskResponse = {
  answer?: string;
  error?: string;
};

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// ---------- Load study material once when the server starts ----------
const chapterPath = path.join(process.cwd(), "data", "chapter_oligopoly.txt");
const videoPath = path.join(process.cwd(), "data", "video_notes.txt");

const chapterText = fs.existsSync(chapterPath)
  ? fs.readFileSync(chapterPath, "utf8")
  : "";
const videoText = fs.existsSync(videoPath)
  ? fs.readFileSync(videoPath, "utf8")
  : "";

// Limit size so we don’t blow the token limit
const combinedContext = (chapterText + "\n\n" + videoText).slice(0, 12000);
// --------------------------------------------------------------------

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AskResponse>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { question } = req.body as { question?: string };

  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Question is required" });
  }

  if (!genAI) {
    console.error("GEMINI_API_KEY is missing");
    return res
      .status(500)
      .json({ error: "Server is not configured with a Gemini API key." });
  }

  try {
    console.log("Gemini key loaded:", apiKey ? "✅ Yes" : "❌ No");
    console.log("Context length:", combinedContext.length);

    const model = genAI.getGenerativeModel({
      // 🔴 IMPORTANT: keep the model name that works for you here.
      // If "gemini-2.0-flash" or "gemini-2.5-flash" worked before, use that.
      model: "gemini-2.0-flash",
    });

    const prompt = `
You are a friendly Economics teacher helping a student revise the AQA Oligopoly chapter.

Use ONLY the information in the context below, which comes from the provided textbook chapter and the two YouTube videos.

Context:
${combinedContext}

Rules:
- Answer in 5–7 short lines.
- Use simple, exam-focused language.
- Highlight definitions, key characteristics, and at most one short example.
- If the answer is not clearly in the context, say "This is not available in the provided material."

Student question: ${question}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const answer =
      text && text.trim().length > 0
        ? text
        : "Sorry, I couldn't find a good answer in the provided material.";

    return res.status(200).json({ answer });
  } catch (error: unknown) {
    console.error("Gemini error:", error);

    let message =
      "There was an error talking to the tutor. Please try again in a moment.";

    if (error instanceof Error) {
      message = error.message;
    }

    return res.status(500).json({ error: message });
  }
}
