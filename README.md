📘 Interactive Economics Study Tool (NotebookLM-Inspired MVP)

An interactive, AI-powered study assistant built using Next.js and Google Gemini API.
This MVP reimagines the learning experience by combining an audio-enabled teacher-student chat with video summaries and exam tips — inspired by Google’s NotebookLM.

🎯 Objective

To create a NotebookLM-style study tool based on the provided AQA Economics – Oligopoly chapter and two YouTube videos.
Students can ask questions, hear answers in audio, and review concise summaries of key topics.

✨ Features
🧩 1. Interactive Teacher–Student Dialogue

Chat interface where students can type or speak questions.

AI teacher answers clearly and plays the response out loud using browser speech synthesis.

Error handling for quota or network issues with friendly fallback messages.

🎧 2. Audio Mode

Every AI answer is spoken aloud to simulate a real tutoring session.

🎥 3. Video Summaries

Notes and exam tips extracted from the two provided YouTube videos:

Video 1 – Oligopoly Features

Video 2 – Behaviour and Kinked Demand Curve

📚 4. Context-Based Learning

The system references real content from:

data/chapter_oligopoly.txt (extracted from the provided PDF)

data/video_notes.txt (summarised transcripts)

Gemini is instructed to answer only from this material for authenticity.

🧠 5. NotebookLM-Inspired Experience

The AI acts like a personalised teacher trained on the given study resources.

Each answer ends with a question or insight to encourage deeper understanding.

🛠️ Tech Stack
Layer Technology
Frontend Next.js (React + TypeScript)
Styling Tailwind CSS
Backend Next.js API Routes (Node.js)
AI Model Google Gemini API (@google/generative-ai)
Voice Web Speech API (text-to-speech)
Deployment Vercel
Data Local .txt files for chapter and video notes
⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/your-username/study-tool.git
cd study-tool

2️⃣ Install Dependencies
npm install

3️⃣ Add Your API Key

Create a file named .env.local in the root directory and add:

GEMINI_API_KEY=your_gemini_api_key_here

(You can generate one free from Google AI Studio
)

4️⃣ Run the Development Server
npm run dev

Visit http://localhost:3000/study

📂 Project Structure
study-tool/
├─ pages/
│ ├─ index.tsx → Landing page
│ ├─ study.tsx → Interactive chat interface
│ └─ api/
│ └─ ask.ts → Handles AI queries with Gemini
├─ data/
│ ├─ chapter_oligopoly.txt → Extracted textbook content
│ └─ video_notes.txt → Summaries and exam tips
├─ public/
├─ styles/
├─ .env.local.example
└─ README.md

⚠️ Note on API Quota

This project uses the Google Gemini API for AI responses.
My personal free-tier quota is currently exhausted, so the deployed version may display a message like:

“The AI tutor ran out of free quota on my account 😅 — but the feature works!
Please add your own GEMINI_API_KEY to test with full AI responses.”

To test with your own key:

Get an API key from Google AI Studio
.

Create a .env.local file in the project root.

Add:

GEMINI_API_KEY=your_own_key_here

Restart the dev server with npm run dev.

🚀 Deployment

Easiest method:

Push your project to a public GitHub repo.

Connect it to Vercel
.

Add the environment variable GEMINI_API_KEY in Vercel → Project → Settings → Environment Variables.

Deploy — your live demo link will look like:

https://study-tool-yourname.vercel.app

🧾 Example Prompts to Try
Type Example Question
Concept “Explain the kinked demand curve in oligopoly.”
Exam “Give me short exam tips for oligopoly.”
Application “Why do firms in oligopoly avoid price wars?”
Video “Summarise the second video on oligopoly behaviour.”
🧑‍💻 Author

Shriram Kulkarni

Built as part of an internship assignment demonstrating practical use of LLMs in education.
