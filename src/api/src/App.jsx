export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server missing GEMINI_API_KEY configuration.' });
  }

  try {
    const { systemPrompt, userPrompt, mediaParts = [] } = req.body;

    if (!userPrompt && mediaParts.length === 0) {
      return res.status(400).json({ error: 'Prompt or media input is required.' });
    }

    const parts = [{ text: userPrompt }, ...mediaParts];

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts }],
          systemInstruction: {
            parts: [{ text: systemPrompt || 'You are ContentPilot AI, an expert SaaS marketing assistant.' }]
          }
        })
      }
    );

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text();
      return res.status(geminiResponse.status).json({ error: 'Gemini API error', details: errText });
    }

    const data = await geminiResponse.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    return res.status(200).json({ text });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
