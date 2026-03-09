# PolicyPulse

PolicyPulse is an AI policy-drift triage tool for teams shipping agentic products.

## What it does
Paste a new policy/regulatory/platform update and your current workflow context. PolicyPulse runs an AI analysis and returns:
- risk score
- top failure modes
- a 48-hour mitigation plan
- short executive summary

## How to Run (from zero)
1. **Prerequisites**
   - Node.js 20+
   - A Compute Community API key
2. `git clone https://github.com/sundaiclaw/sundai-policypulse-212237.git`
3. `cd sundai-policypulse-212237`
4. Install dependencies:
   - `npm install`
5. Create `.env` (or use workspace `.env.sundai`) with:
   - `CC_API_KEY=...`
   - `CC_BASE_URL=https://computecommunity.com/sundai-server/v1`
   - `CC_MODEL=MiniMaxAI/MiniMax-M2.5`
6. Run:
   - `npm start`
7. Open local URL:
   - `http://localhost:3000`

## Limitations / known gaps
- No auth / user accounts yet
- Single-analysis flow (no history)
- Prompt and output format are fixed
- Demo tunnel URL may rotate

Build on Sundai Club on March 8, 2026  
Sundai Project: https://www.sundai.club/projects/61aec86e-cfe9-4533-a9c0-dff6520574e1
