import { CATEGORY_KEYS } from "../../resources.js";

// PlainSpeak help-navigator endpoint.
// Takes a person's situation in plain language and returns:
//   - a short, calm "here's what to do this week" plan
//   - which support CATEGORIES are relevant (mapped to our curated resource list)
// The crisis hotlines are ALWAYS shown by the UI regardless of this output —
// that's the human-in-the-loop / responsible-AI guardrail.

const MODEL = "gemini-2.0-flash";

export async function POST(req) {
  const { situation } = await req.json().catch(() => ({}));

  if (!situation || situation.trim().length < 3) {
    return Response.json({ error: "Please describe your situation." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Server is missing GEMINI_API_KEY. Copy .env.local.example to .env.local and add your key." },
      { status: 500 }
    );
  }

  const prompt = `You are a calm, kind guide that helps people in New Jersey who are overwhelmed and don't know where to start. A person wrote this:

"${situation}"

Respond ONLY with valid JSON (no markdown fences) in exactly this shape:
{
  "summary": "one warm, plain-language sentence reflecting what they're facing",
  "steps": ["3 to 5 short, concrete next steps for THIS WEEK, plain language, no jargon"],
  "categories": ["subset of these exact keys that apply: ${CATEGORY_KEYS.join(", ")}"]
}

Rules: Be warm and non-judgmental. Never diagnose. Never promise outcomes. Keep steps doable. Only use category keys from the list provided.`;

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, responseMimeType: "application/json" },
        }),
      }
    );

    if (!r.ok) {
      const detail = await r.text();
      return Response.json({ error: "Gemini request failed", detail }, { status: 502 });
    }

    const data = await r.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = { summary: "", steps: [], categories: [] };
    }

    // Defensive: only keep valid category keys.
    const categories = (parsed.categories || []).filter((c) => CATEGORY_KEYS.includes(c));
    return Response.json({
      summary: parsed.summary || "",
      steps: Array.isArray(parsed.steps) ? parsed.steps.slice(0, 5) : [],
      categories,
    });
  } catch (e) {
    return Response.json({ error: "Something went wrong", detail: String(e) }, { status: 500 });
  }
}
