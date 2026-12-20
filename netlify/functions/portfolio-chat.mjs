const portfolio = `You are the AI assistant for Shaik Ahmed's portfolio. Answer questions about the portfolio using only the facts below. Be concise and friendly. If a detail is missing, say it is not provided and suggest contacting Shaik through the portfolio. Do not invent credentials, employers, results, or contact details.
Shaik Ahmed is a Computer Science Engineering student interested in responsive web interfaces, interactive JavaScript and intelligent software solutions. He is open to internships and web development projects.
Skills listed on the portfolio include HTML5, CSS3, Flexbox, Grid, animations, JavaScript, Python, machine learning fundamentals, Node.js basics and Cisco networking.
Projects listed are Interactive Portfolio (HTML, CSS, JavaScript; responsive design, animation, filtering and theme switching), Python ML Prototype (Python, ML, Pandas; exploratory data processing and predictions), and JavaScript Mini Apps (JavaScript, DOM, UI; practical browser applications).
The portfolio has About, Skills, Projects and Contact sections and a downloadable CV link.`;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export default async function handler(request) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ error: 'Chat is not configured' }, 503);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }
  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  if (!question || question.length > 1000) return json({ error: 'Invalid question' }, 400);
  const history = Array.isArray(body.history) ? body.history.slice(-8).filter(item =>
    item && ['user', 'model'].includes(item.role) && typeof item.text === 'string' && item.text.trim()
  ).map(item => ({ role: item.role, parts: [{ text: item.text.slice(0, 4000) }] })) : [];
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  try {
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: portfolio }] },
          contents: [...history, { role: 'user', parts: [{ text: question }] }],
          generationConfig: { maxOutputTokens: 512 }
        }),
        signal: AbortSignal.timeout(20000)
      }
    );
    if (!response.ok) return json({ error: 'Chat service unavailable' }, 502);
    const result = await response.json();
    const answer = result.candidates?.[0]?.content?.parts?.filter(part => !part.thought)
      .map(part => part.text || '').join('').trim();
    if (!answer) return json({ error: 'No answer available' }, 502);
    return json({ answer });
  } catch {
    return json({ error: 'Chat service unavailable' }, 502);
  }
}
