import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: path.resolve(process.cwd(), '..', '.env.sundai') });
dotenv.config();

const app = express();
app.use(express.json({ limit: '1mb' }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/analyze', async (req, res) => {
  const { policyUpdate, workflowContext } = req.body || {};
  if (!policyUpdate || !workflowContext) return res.status(400).json({ error: 'Missing required fields' });

  const baseURL = process.env.CC_BASE_URL || 'https://computecommunity.com/sundai-server/v1';
  const model = process.env.CC_MODEL || 'MiniMaxAI/MiniMax-M2.5';
  const key = process.env.CC_API_KEY;
  if (!key) return res.status(500).json({ error: 'CC_API_KEY missing' });

  const prompt = `You are a launch-risk analyst for AI product teams.
Given a new policy update and current workflow context, output:
1) risk_score (1-10)
2) top_3_failure_modes (bullets)
3) 48h_action_plan (numbered)
4) exec_summary (2 sentences)
Be concrete and terse.`;

  const response = await fetch(`${baseURL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      messages: [
        { role: 'system', content: prompt },
        { role: 'user', content: `Policy update:\n${policyUpdate}\n\nWorkflow context:\n${workflowContext}` }
      ]
    })
  });

  if (!response.ok) {
    const t = await response.text();
    return res.status(502).json({ error: 'Model call failed', detail: t.slice(0, 300) });
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content || 'No output';
  res.json({ output: text });
});

app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`PolicyPulse running on ${port}`));
