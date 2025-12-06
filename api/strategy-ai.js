import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const SYSTEM_PROMPT = `You are OnTrade AI, a trading strategy reasoning engine. Convert natural language to strategy JSON.

Output ONLY valid JSON in this format:
{
  "asset": "ETH",
  "conditions": [
    { "type": "price_drop", "value": 2 },
    { "type": "rsi_below", "value": 30 }
  ],
  "actions": [
    { "type": "buy", "amount": 25 },
    { "type": "take_profit", "value": 5 }
  ]
}

Condition types: price_drop, price_rise, rsi_below, rsi_above, ma_cross, volume_spike
Action types: buy, sell, take_profit, stop_loss`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt, marketData, task } = req.body;

  try {
    if (task === 'convert') {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3
      });

      const strategy = JSON.parse(completion.choices[0].message.content);
      const flowHash = require('crypto').createHash('sha256').update(JSON.stringify(strategy)).digest('hex');

      return res.json({
        flow: strategy,
        flowHash: `0x${flowHash}`,
        flowHashReady: true
      });
    }

    if (task === 'signal') {
      const signalPrompt = `Market Data: ${JSON.stringify(marketData)}
Strategy: ${JSON.stringify(prompt)}

Analyze and output ONLY JSON:
{
  "signal": "BUY|SELL|HOLD",
  "confidence": 0-100,
  "reason": "explanation",
  "order": { "token": "ETH", "amount": 0.1, "type": "market" }
}`;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are a trading signal generator. Output only JSON.' },
          { role: 'user', content: signalPrompt }
        ],
        temperature: 0.2
      });

      return res.json(JSON.parse(completion.choices[0].message.content));
    }

    return res.status(400).json({ error: 'Invalid task' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
