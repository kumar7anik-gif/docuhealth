module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('POST only');
  const model = String(req.query.model || '');
  if (!/^gemini-[a-z0-9.-]+$/.test(model)) return res.status(400).json({ error: { message: 'Bad model' } });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: { message: 'GEMINI_API_KEY is not set in Vercel' } });
  const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body });
    const text = await r.text();
    res.setHeader('Content-Type', 'application/json');
    return res.status(r.status).send(text);
  } catch (e) {
    return res.status(502).json({ error: { message: 'Could not reach Gemini: ' + e.message } });
  }
};
