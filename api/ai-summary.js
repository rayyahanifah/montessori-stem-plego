// Vercel Serverless Function: /api/ai-summary
// Reads GEMINI_API_KEY securely from Vercel Environment Variables (never exposed to browser).
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: { message: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.' }
    });
  }

  try {
    const { prompt } = req.body || {};
    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: { message: 'Missing prompt in request body.' } });
    }

    const models = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-flash-lite-latest', 'gemini-3.8-flash'];
    const errors = [];

    for (const model of models) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const apiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 2048 }
        })
      });

      const data = await apiRes.json().catch(() => ({}));
      if (apiRes.ok) {
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const text = parts.map(p => p.text || '').join(' ').trim();
        if (text) {
          return res.status(200).json({ summary: text, model });
        }
        errors.push(`${model}: empty response`);
      } else {
        const msg = data?.error?.message || `HTTP ${apiRes.status}`;
        errors.push(`${model} (${apiRes.status}): ${msg}`);
        if (apiRes.status !== 404 && apiRes.status !== 503 && apiRes.status !== 429) {
          break;
        }
      }
    }

    return res.status(502).json({ error: { message: errors[0] || 'Gemini API request failed.' } });
  } catch (err) {
    return res.status(500).json({ error: { message: err?.message || 'Internal server error' } });
  }
}
