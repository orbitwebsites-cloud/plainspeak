# PlainSpeak

**Find help, made clear.** Describe what you're going through in plain language, and PlainSpeak turns it into calm, concrete next steps and connects you to real support in New Jersey.

Built for **Build with Gemini** · pitched at **Creator Colosseum**. Next.js + Tailwind + Gemini API.

---

## The problem
People don't get help because the systems are confusing, the information is scattered, and asking feels overwhelming. PlainSpeak removes the friction: one box, plain words in → a clear plan + real resources out.

## How it works
1. You type your situation in your own words.
2. Gemini turns it into a one-line reflection + 3–5 doable steps for *this week*, and tags which kinds of support apply.
3. The app maps those tags to a **hand-verified** list of real NJ resources (not AI-invented links).
4. **Crisis hotlines are always shown**, no matter what — the safety guardrail.

## Built with
Next.js (App Router) · Tailwind CSS · Google Gemini API (`gemini-2.0-flash`) · Vercel

## AI architecture (submission notes)
- **Input:** free-text description of a person's situation.
- **AI capability:** Gemini for empathetic summarization + structured classification into support categories (returns strict JSON).
- **Processing:** server route validates the categories against a curated allow-list; the UI renders only verified resources.
- **Output:** a plain-language plan + matched real-world resources.

## Human-in-the-loop
The AI never decides whether someone is "in crisis" or gates access to help. Crisis hotlines are shown to **everyone, every time**, independent of the model's output — a human always stays in control of the most important decision.

## Responsible-AI guardrail
- **Risk:** the model could misjudge an urgent situation or hallucinate a resource.
- **Mitigation:** resources come from a hand-checked list (`app/resources.js`), the model can only *select* from known-good categories, and the 988 / 741741 / NJ 211 crisis lines are always visible regardless of classification.

## Run it locally
```bash
npm install
cp .env.local.example .env.local   # then paste your free Gemini key
npm run dev                        # http://localhost:3000
```
Get a free Gemini API key at https://aistudio.google.com/apikey

## Notes
General guidance only — not legal, medical, or professional advice.
