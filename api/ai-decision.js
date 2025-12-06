// API endpoint for OpenAI trading decisions
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { price, sentiment, token, threshold } = req.body;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert crypto trading AI. Analyze market data and provide trading decisions. Respond with ONLY: BUY, SELL, or HOLD followed by a brief reason.'
          },
          {
            role: 'user',
            content: `Analyze this trading scenario:
Token: ${token}
Current Price: $${price}
Market Sentiment: ${sentiment}
Threshold: ${threshold}%

Should I BUY, SELL, or HOLD? Provide decision and brief reason.`
          }
        ],
        temperature: 0.7,
        max_tokens: 100
      })
    });

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    let decision = 'HOLD';
    if (aiResponse.includes('BUY')) decision = 'BUY';
    else if (aiResponse.includes('SELL')) decision = 'SELL';

    res.status(200).json({
      decision,
      reasoning: aiResponse,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
