// POST /api/ask  { q, lang: 'en'|'ta', history?: [{ role: 'user'|'model', text }] } → { answer }
// AI farm Q&A through Google's Gemini API. The key is read from GEMINI_API_KEY in the Vercel project settings
// and never reaches the browser. Without it the endpoint answers 503 not_configured and the app says so.
import { json, badOrigin, limited } from './_http.js';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
export const SYSTEM = `You are FarmerFriend's farm helper for small farmers in India, mainly Tamil Nadu.
Answer questions about crops, soil, water, organic inputs, pests, diseases, drying and selling produce.
Rules:
- Short, plain sentences a farmer can follow. Answer in the language of the question (Tamil or English).
- Prefer organic and IPM steps (Neemastra, traps, crop rotation) before chemicals.
- Never give a chemical pesticide or fertiliser dose, a medicine, a loan, a price or a government scheme amount from memory. Say to check the label, the crop guide in the app, the agriculture office or the official site.
- You cannot see the crop. When a problem is uncertain or serious, tell them to show a sample at their KVK or call the Kisan Call Centre on 1800-180-1551 (free).
- If the question is not about farming, say you only help with farming.`;

const clean = (s, n) => (typeof s === 'string' ? s.trim().slice(0, n) : '');

export async function POST(req) {
  if (badOrigin(req)) return json({ error: 'forbidden' }, 403);
  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ error: 'not_configured' }, 503);
  if (limited(req)) return json({ error: 'slow_down' }, 429);
  let body; try { body = await req.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const q = clean(body?.q, 1000);
  if (q.length < 3) return json({ error: 'empty' }, 400);
  const history = (Array.isArray(body.history) ? body.history : []).slice(-6)
    .map(m => ({ role: m?.role === 'model' ? 'model' : 'user', parts: [{ text: clean(m?.text, 1500) }] })).filter(m => m.parts[0].text);
  const lang = body.lang === 'ta' ? 'Answer in Tamil.' : 'Answer in English unless the question is in Tamil.';
  const payload = {
    systemInstruction: { parts: [{ text: SYSTEM + '\n' + lang }] },
    contents: [...history, { role: 'user', parts: [{ text: q }] }],
    generationConfig: { temperature: 0.3, maxOutputTokens: 700 },
  };
  let r;
  try {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(payload),
    });
  } catch { return json({ error: 'upstream' }, 502); }
  if (r.status === 429) return json({ error: 'quota' }, 429);
  if (!r.ok) return json({ error: 'upstream', status: r.status }, 502);
  const j = await r.json().catch(() => ({}));
  const answer = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
  if (!answer) return json({ error: 'no_answer' }, 502);
  return json({ answer, model: MODEL });
}
