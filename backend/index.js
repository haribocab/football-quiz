import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors()); // フロントエンドからの通信を許可
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // .envに保存したキーを使用
});

app.post('/api/friendly-transform', async (req, res) => {
  try {
    const { text } = req.body;

    // Node.jsの真骨頂：非同期(async/await)でOpenAIを待つ
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // 安くて速いモデル
      messages: [
        { 
          role: "system", 
          content: "あなたは絵文字使いの達人です。入力された真面目な文章を、内容は変えずに、絵文字をたくさん使って最高にフレンドリーで温かい文章に変換してください。" 
        },
        { role: "user", content: text },
      ],
    });

    res.json({ result: completion.choices[0].message.content });
  } catch (error) {
    console.error('OpenAI Error:', error);
    res.status(500).json({ error: 'AIの呼び出しに失敗しました。' });
  }
});

const PORT = 3001; // フロントエンド(5173)と被らないように3001
app.listen(PORT, () => console.log(`Backend server: http://localhost:${PORT}`));