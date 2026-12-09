exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'POST only' };
  const model = (event.queryStringParameters || {}).model || '';
  if (!/^gemini-[a-z0-9.-]+$/.test(model)) return { statusCode: 400, body: 'Bad model' };
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { statusCode: 500, body: JSON.stringify({ error: { message: 'GEMINI_API_KEY is not set in Netlify' } }) };
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: event.body });
  return { statusCode: r.status, headers: { 'Content-Type': 'application/json' }, body: await r.text() };
};
