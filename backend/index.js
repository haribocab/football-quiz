import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/friendly-transform', async (req, res) => {
  const clientKey = req.headers['x-api-key'];

  if (!clientKey || clientKey !== process.env.APP_API_KEY) {
    return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
  }

  try {
    const { text } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { 
          role: "system", 
          content: "You're an emoji expert. Please make this text more friendly using emojis." 
        },
        { role: "user", content: text },
      ],
    });

    res.json({ result: completion.choices[0].message.content });
  } catch (error) {
    console.error('OpenAI API Error:', {
      status: error.status,
      message: error.message,
      code: error.code,
      type: error.type
    });

    res.status(500).json({
      error: error.message || 'OpenAI API request failed'
    });
  }
});

const PORT = process.env.APP_PORT || 3001;
app.listen(PORT, () => console.log(`Backend server: http://localhost:${PORT}`));