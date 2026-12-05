# company-intelligence

Demo app for SenpAI "Own Your Intelligence". A designer rejects an AI warning and picks "The regulation changed" as the reason. That issues a ticket, the Software Factory runs its steps, and the Company Brain, the agents, and the routes between agents are updated.

> SenpAI「Own Your Intelligence」のデモアプリ。設計者が AI の警告を Reject し、理由に「法規が変わった」を選ぶとチケットが発行され、Software Factory の工程を経て、Company Brain・Agent・Agent 同士の関係が更新される。

- Spec / 仕様: [docs/spec.md](docs/spec.md)
- Implementation plan / 実装計画: [plans/senpai-own-your-intelligence-demo.md](plans/senpai-own-your-intelligence-demo.md)
- Demo operations guide (what is LLM vs scripted, how to start, troubleshooting) / デモ手順書(何が LLM で何が台本か、起動方法、困ったとき): [docs/demo-ops.md](docs/demo-ops.md)

## Development / 開発

```bash
npm install
```

```bash
cp .env.example .env
```

Fill in `.env` only when you want to call the LLM.

> LLM を使うときだけ `.env` に値を入れる。

```bash
npm run dev
```

| Command | What it does / 内容 |
|---|---|
| `npm run dev` | Dev server, including `/api/factory-step`<br>開発サーバー(`/api/factory-step` も動く) |
| `npm run build` | Type check and build<br>型チェックとビルド |
| `npm test` | Vitest: state machine, server input validation, recorded outputs, and more<br>Vitest(状態機械・サーバーの入力検証・録画済み出力など) |
| `npm run test:e2e` | Playwright: full run in English and Japanese with `?offline=1`<br>Playwright(`?offline=1` で日英の通し) |
| `npm run record` | Run steps 1–4 against the real LLM and draft the recorded outputs<br>工程1〜4を実際の LLM で動かし、録画済み出力の下書きを作る |

Stack: React 19 + Vite 8 + TypeScript, 3D with three.js (@react-three/fiber), LLM via the OpenAI Responses API with structured output. `api/factory-step.ts` is the Vercel Function; the logic lives in `server/factory/`. The UI opens in English and has a ja/en toggle in the header.

> 構成: React 19 + Vite 8 + TypeScript、3D は three.js(@react-three/fiber)、LLM は OpenAI Responses API(構造化出力)。`api/factory-step.ts` が Vercel Function、処理の本体は `server/factory/`。画面は英語で開き、ヘッダーの切替ボタンで日英を切り替える。
