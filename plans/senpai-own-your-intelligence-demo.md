# Implementation plan: SenpAI "Own Your Intelligence" demo app / 実装計画: SenpAI「Own Your Intelligence」デモアプリ

## Purpose / Background / 目的 / 背景

Build the demo decided in `docs/spec.md` from scratch in this repository.
When the designer Rejects the AI's warning and picks "The regulation changed" (「法規が変わった」) as the reason, a ticket is issued. The Software Factory runs its steps triggered by the ticket and updates the Company Brain, the Agents, and the relationships between Agents. Returning to the design screen, the updates are reflected, and the same operation produces a different warning. The goal is to be able to show this whole sequence reliably and repeatedly during the hackathon judging.

> `docs/spec.md` で決めたデモを、このリポジトリで一から作る。
> 設計者がAIの警告を Reject し、理由に「法規が変わった」を選ぶとチケットが発行される。Software Factory がチケットをきっかけに工程を流し、Company Brain・Agent・Agent同士の関係を更新する。設計画面に戻ると更新が反映され、同じ操作で警告が変わる。この一連をハッカソンの審査で、確実に・繰り返し見せられることが目的。

## Current understanding / 現状の理解

- The repository contains only `README.md` and `docs/spec.md`. There is no code.
- Runtime environment (this PC): Node v22.23.4, npm 10.9.9. pnpm is not available (corepack fails), so use npm.
- Remote: `git@github.com:c0mpiled-next-roots/company-intelligence.git`. The Vercel CLI is not installed, and there is no Vercel project yet.

> - リポジトリにあるのは `README.md` と `docs/spec.md` だけ。コードはない。
> - 実行環境(このPC): Node v22.23.4、npm 10.9.9。pnpm は使えない(corepack が失敗する)ので npm を使う。
> - リモート: `git@github.com:c0mpiled-next-roots/company-intelligence.git`。Vercel CLI は未インストールで、Vercel プロジェクトもまだない。

## Requirements / Scope / 要件・スコープ

### In scope / スコープ内

1. Design screen ("1. Design screen" in `docs/spec.md`; visual details in "Screen appearance" below)
   - 3D CAD view: flange, thickness slider (initial value 10 mm), R5/R3 toggle
   - Company Brain knowledge graph
   - Brain-shaped Agent network (3 departments, 7 Agents)
   - Header: part info, ticket badge, language toggle, LIVE / RECORDED indicator
2. Warning → Reject → choose a reason → issue ticket #128
   - Three reason options plus a free-text field
   - A ticket is issued only for "The regulation changed" (「法規が変わった」). Otherwise, show a "Recorded" (「記録しました」) toast and stop there
3. Factory screen ("2. Software Factory screen" and the step table in `docs/spec.md`)
   - Show the 9 steps GitHub Actions-style. A step has 5 states: waiting / running / success / failed / awaiting approval
   - Steps 1–4 (Regulation research, Diff inventory, Goal setting, Planning (3 in parallel)) actually run on the OpenAI API
   - Steps 5–7 (Implement, QA, Before/After) replay a script, including a staged QA failure once and a send-back to Implement
   - Steps 8–9: Deploy via the approver's (Head of Design) approve button
4. The update effect when returning to the design screen, and the warning that changes when the operation is repeated ("Effects when returning to the design screen" in `docs/spec.md`)
5. Japanese/English toggle (all screen text, fixed data, and recorded LLM outputs)
6. A fallback that runs to the end even without an API key, without the passphrase, or with the network down
7. Deploy to Vercel, and local startup instructions for the demo PC

> 1. 設計画面(`docs/spec.md` の「1. 設計画面」。見た目の詳細は下の「画面の見た目」)
>    - 3D の CAD ビュー: フランジ、板厚スライダー(初期値 10 mm)、R5/R3 切替
>    - Company Brain の知識グラフ
>    - 脳型の Agent 網(3部門・7体)
>    - ヘッダー: 部品情報、チケットのバッジ、言語切替、LIVE / RECORDED の表示
> 2. 警告 → Reject → 理由の選択 → チケット #128 発行
>    - 理由の選択肢は3つと自由入力欄
>    - チケットを発行するのは「法規が変わった」のときだけ。それ以外は「記録しました」のトーストを出して終わる
> 3. Factory 画面(`docs/spec.md` の「2. Software Factory 画面」と工程表)
>    - 9工程を GitHub Actions 風に表示する。工程の状態は 待機 / 実行中 / 成功 / 失敗 / 承認待ち の5つ
>    - 工程1〜4(法規調査・差分の棚卸し・ゴール設定・3並列の計画)は OpenAI API で実際に動かす
>    - 工程5〜7(実装・QA・Before/After)は台本どおりに再生する。QA で1回失敗し、実装に差し戻す演出を含む
>    - 工程8〜9: 承認者(設計部長)の承認ボタンで Deploy する
> 4. 設計画面に戻ったときの更新演出と、再操作で変わる警告(`docs/spec.md` の「設計画面に戻ったときの演出」)
> 5. 日本語と英語の切替(画面の文言、固定データ、録画済みのLLM出力の全部)
> 6. API キーがなくても、合言葉がなくても、ネットワークが切れていても、最後まで通るフォールバック
> 7. Vercel へのデプロイと、デモ用PCでのローカル起動手順

### Out of scope / スコープ外

- Loading real CAD files (STEP/STL). The flange is built from three.js primitive shapes
- The exact text of real regulations. Regulation documents are written as summaries for the demo, and the screen shows "Revision content is a demo assumption" (「改定内容はデモ用の想定」)
- Web search. Regulation research has the LLM read regulation documents placed on the server
- Running open models locally, or real training (LoRA, etc.)
- Real execution of steps 5–7 (code generation, test runs, video recording)
- Login, DB, multiple users, ticket persistence
- A flow that creates a ticket from any reason other than "The regulation changed" (「法規が変わった」)

> - 本物の CAD ファイル(STEP/STL)の読み込み。フランジは three.js の基本形状で作る
> - 実在する法規の正確な条文。法規文書はデモ用の要約として書き、画面に「改定内容はデモ用の想定」と出す
> - Web 検索。法規調査は、サーバーに置いた法規文書を LLM が読む形にする
> - オープンモデルのローカル実行や、本物の学習(LoRA など)
> - 工程5〜7の本物の実行(コード生成・テスト実行・動画の録画)
> - ログイン、DB、複数ユーザー、チケットの永続化
> - 「法規が変わった」以外の理由からチケットを作る流れ

## Design approach / 設計方針

### Tech stack / 技術スタック

| Purpose<br>用途 | Choice<br>採用 | Reason<br>理由 |
|---|---|---|
| Build<br>ビルド | Vite 8 | Fast startup, and deploys to Vercel as is<br>起動が速く、Vercel にそのまま載る |
| UI | React 19 + TypeScript | The Factory screen's state (steps, logs, send-backs) can be handled as components<br>Factory 画面の状態(工程・ログ・差し戻し)を部品で扱える |
| 3D | three.js + @react-three/fiber + @react-three/drei | 3D can be written declaratively inside React<br>React の中で宣言的に3Dを書ける |
| Graphs (Brain, Agent network)<br>グラフ(Brain・Agent網) | Custom SVG components<br>自前の SVG コンポーネント | About a dozen nodes at fixed positions. We want fine CSS control over effects like glowing, lines extending, and signals flowing<br>ノードは十数個で位置は固定。光る・線が伸びる・信号が流れるといった演出を CSS で細かく制御したい |
| LLM | OpenAI Responses API(npm `openai` v7)+ zod | Structured output (JSON schema) fixes the shape of each step's output<br>構造化出力(JSON スキーマ)で各工程の出力の形を固定する |
| State management<br>状態管理 | React `useReducer` + Context<br>React の `useReducer` + Context | The demo's progress can be expressed as a single state machine. No external libraries<br>デモの進行は1本の状態機械で表せる。外部ライブラリは入れない |
| Testing<br>テスト | Vitest (logic) + Playwright (E2E)<br>Vitest(ロジック)+ Playwright(E2E) | Automatically check the demo's single path end to end<br>デモの1本道を自動で通しで確認する |

### Directory layout (at the repository root) / ディレクトリ構成(リポジトリ直下に置く)

```
index.html
package.json / vite.config.ts
tsconfig.json                # For the client (src/) / クライアント用(src/)
tsconfig.server.json         # For local type checking of api/ and server/ / api/ と server/ の手元での型チェック用
.env.example                 # Variable names only / 変数名だけを書く
api/factory-step.ts          # Vercel Function (production) / Vercel Function(本番)
api/tsconfig.json            # Config read by the Vercel function build / Vercel の関数のビルドが読む設定
server/factory/              # Core logic of steps 1–4, used by both api and the dev server / 工程1〜4の処理本体。api と開発サーバーの両方から使う
  prompts.ts / schemas.ts / runStep.ts / auth.ts
  regulations.ts             # Holds the two regulation documents (old and revised) as strings / 法規文書2つ(旧版・改定版)を文字列として持つ
src/
  main.tsx / App.tsx         # Screen switching (Design ⇄ Factory) / 画面の切替(設計 ⇄ Factory)
  state/demo.ts              # Demo state machine (reducer) / デモの状態機械(reducer)
  state/persist.ts           # Save to and restore from sessionStorage / sessionStorage への保存と復元
  i18n/                      # Dictionaries and useT() / 辞書と useT()
  data/                      # Fixed data / 固定データ
    brain.ts / agents.ts / rules.ts / ticket.ts / patch-128.ts
    recorded/step1.json … step4c.json   # Recorded outputs of steps 1–4 (ja/en) / 工程1〜4の録画済み出力(ja/en)
  components/                # Header, BrainGraph, AgentNetwork
  screens/design/            # CadViewer, ParamPanel, WarningCard, RejectReasons, TicketToast
  screens/factory/           # Pipeline, StepLog, BeforeAfter, ApprovalBar
  factory/runner.ts          # Client-side driver that advances the steps in order / 工程を順に進めるクライアント側の進行役
  factory/script.ts          # Script for steps 5–7 / 工程5〜7の台本
public/fonts/                # Fonts used on screen (not loaded from a CDN) / 画面で使うフォント(CDN から読まない)
tests/unit/ / tests/e2e/
```

### Screen appearance / 画面の見た目

This section is the reference for the look. Do not bring in external code or assets.

> 見た目の基準はこの節とする。外部のコードや素材は持ち込まない。

- Dark theme. The background is near-black, panels are a slightly lighter navy, and the accent color is blue
- Design screen layout: CAD on the left (about 60% of the width); the right side split top and bottom, with the Brain on top and the Agent network below
- A small panel at the top left of the CAD with the thickness slider and the R5/R3 toggle. The "fillet (R) selection" in `docs/spec.md` is represented by this toggle. The warning, reason selection, and ticket toast are overlaid on the lower part of the CAD
- Brain: node colors by type (part = blue, generation = gray, revision = amber, document = green, new node = thick green border)
- Agent network: each department is an island enclosed by a dotted circle (Design HQ = blue, Manufacturing = purple, Governance = teal). New routes are thick amber lines with a signal-flow animation
- Factory screen: the row of steps at the top (step 4 stacks its three vertically), the output log of the selected step at the bottom. The approve button is shown with the approver's role (Head of Design)

> - 配色はダークテーマ。背景はほぼ黒、パネルは一段明るい紺、強調色は青
> - 設計画面のレイアウト: 左に CAD(横幅の約6割)、右を上下に分けて、上に Brain、下に Agent 網
> - CAD の左上に、板厚スライダーと R5/R3 の切替を載せた小さなパネル。`docs/spec.md` の「R部の選択」はこの切替で表す。警告・理由の選択・チケットのトーストは、CAD の下側に重ねて出す
> - Brain: ノードは種類で色を分ける(部品=青、世代=灰、改訂=アンバー、文書=緑、新規ノード=緑の太枠)
> - Agent 網: 部門を点線の円で囲んだ島にする(設計本部=青、ものづくり=紫、ガバナンス=ティール)。新しい経路はアンバーの太線で、信号が流れるアニメーションを付ける
> - Factory 画面: 上段に工程の並び(工程4は3つを縦に並べる)、下段に選択中の工程の出力ログ。承認ボタンは承認者の役職(設計部長)を添えて出す

### Fixed data / 固定データ

- Brain initial state: includes part FLG-SUS-001, generations (2020 model, 2025 model), revision △R5→R3, and defect report FLG-2019-10. The newly added "UN-R100 revision" (「UN-R100 改定」) node connects to △R5→R3
- Agent initial state: the 7 Agents in `docs/spec.md`. Regulatory is v1.0. The Regulatory → Structural route does not exist yet
- Initial parameters: thickness 10 mm, R5
- `patch-128.ts` (the changes applied on Deploy): add one Brain node, update Regulatory to v1.1, add the Regulatory → Structural route

> - Brain の初期状態: 部品 FLG-SUS-001、世代(2020年モデル・2025年モデル)、改訂 △R5→R3、不具合報告書 FLG-2019-10 を含める。新しく追加する「UN-R100 改定」ノードは △R5→R3 とつなぐ
> - Agent の初期状態: `docs/spec.md` の7体。法規認証は v1.0。法規認証 → 構造設計 の経路はまだない
> - パラメータの初期値: 板厚 10 mm、R5
> - `patch-128.ts`(Deploy で適用する変更): Brain ノードを1つ追加、法規認証を v1.1 に更新、法規認証 → 構造設計 の経路を追加

### Demo state machine (`src/state/demo.ts`) / デモの状態機械(`src/state/demo.ts`)

The stages of the screens and effects are held in a single state. `phase` advances in the following order.

> 画面と演出の段階を1つの状態で持つ。`phase` は次の順に進む。

| phase | Screen<br>画面 | Action to advance<br>次に進む操作 |
|---|---|---|
| `editing` | Design screen<br>設計画面 | Select R3 (`warned` before the patch is applied, `consulting` after)<br>R3 を選ぶ(パッチ適用前なら `warned`、適用後なら `consulting`) |
| `warned` | Past-defect warning<br>過去不具合の警告 | Reject. "Revert to R5" (「R5に戻す」) reverts to R5 and goes to `editing`<br>Reject。「R5に戻す」なら R5 に戻して `editing` |
| `askingReason` | Reason options<br>理由の選択肢 | "The regulation changed" (「法規が変わった」) → `ticketIssued`. Any other option, or free text only → `reasonRecorded`<br>「法規が変わった」なら `ticketIssued`。それ以外か自由入力だけなら `reasonRecorded` |
| `reasonRecorded` | "Recorded" (「記録しました」) toast<br>「記録しました」のトースト | Automatically returns to `editing`. R stays at R3. Until a ticket is issued, the warning is shown again the next time R is changed R5 → R3 (so the reason can be chosen again)<br>自動で `editing` に戻る。R は R3 のまま。チケットが出るまでは、次に R5 → R3 と変えたときに警告をもう一度出す(理由を選び直せるようにするため) |
| `ticketIssued` | Ticket #128 toast<br>チケット #128 のトースト | "Open in Software Factory" (「Software Factory で開く」)<br>「Software Factory で開く」 |
| `factoryRunning` | Factory screen. Steps 1–7 progress. Step 7 succeeds after playing Before/After once through<br>Factory 画面。工程1〜7が進む。工程7は Before/After を1回通して再生したら成功 | Advances automatically when step 8 becomes awaiting approval<br>工程8が承認待ちになると自動で次へ |
| `awaitingApproval` | Before/After loop playback and the approve button<br>Before/After のループ再生と承認ボタン | Approve<br>承認 |
| `deployed` | Step 9 succeeded. Deploy-complete display<br>工程9が成功。Deploy 完了の表示 | "Back to design screen" (「設計画面に戻る」)<br>「設計画面に戻る」 |
| `applyingUpdate` | Update effect on return (about 3 seconds). R is reset to R5 on entry<br>戻ったときの更新演出(約3秒)。入った時点で R を R5 に戻す | Automatically to `updated`<br>自動で `updated` |
| `updated` | Design screen after the update<br>更新後の設計画面 | Select R3<br>R3 を選ぶ |
| `consulting` | A signal flows along the new route (about 1.5 seconds)<br>新しい経路に信号が流れる(約1.5秒) | Automatically to `newWarning`<br>自動で `newWarning` |
| `newWarning` | New warning<br>新しい警告 | End<br>終わり |

- The per-step status (`pending` / `running` / `success` / `failed` / `waiting`), each step's output, and whether that output is LIVE or RECORDED are also held in the same state.
- The Brain and the Agent network are drawn from "initial data + applied patches". `patch-128.ts` is applied on Deploy.
- State is saved to sessionStorage, so that an accidental reload during the demo resumes from the same scene. On restore:
  - A step saved while still `running` is reset to `pending` and re-run from that step
  - Time-driven phases (`applyingUpdate`, `consulting`) replay their effect from the start, then advance
  - The `reasonRecorded` toast is not shown again; return to `editing`
- Reset: `?reset=1` or `Shift+R` returns to the initial `editing` state.
  - Ignore `Shift+R` while a text input has focus
  - Resetting does not clear the passphrase in sessionStorage. This prevents unknowingly ending up in RECORDED after a rehearsal
  - Once `?reset=1` is applied, remove it from the URL with `history.replaceState`, so later reloads do not repeat the reset

> - 工程ごとの状態(`pending` / `running` / `success` / `failed` / `waiting`)と、各工程の出力と、その出力が LIVE か RECORDED かも同じ状態に持つ。
> - Brain と Agent 網は「初期データ + 適用済みパッチ」で描く。Deploy したときに `patch-128.ts` を適用する。
> - 状態は sessionStorage に保存する。デモ中にうっかり再読み込みしても、同じ場面から再開できるようにするため。復元するときは次のように扱う。
>   - `running` のまま保存された工程は `pending` に戻し、その工程から進め直す
>   - 時間で進む phase(`applyingUpdate`・`consulting`)は、演出を最初からやり直してから次へ進む
>   - `reasonRecorded` のトーストは出し直さず、`editing` に戻す
> - リセット: `?reset=1` か `Shift+R` で `editing` の初期状態に戻す。
>   - 文字入力欄にフォーカスがあるときは `Shift+R` を無視する
>   - リセットしても、sessionStorage の合言葉は消さない。リハーサルのあとに、気づかないまま RECORDED になるのを防ぐため
>   - `?reset=1` は適用したら `history.replaceState` で URL から消す。以後の再読み込みでリセットが繰り返されないようにするため

### How warnings are shown / 警告の出し方

- Warnings do not use the LLM; they come from fixed rules in `rules.ts` (fired when R changes from 5 to 3). The text is also prepared in advance in Japanese and English. This avoids false positives during the demo.
- There are two rules: "before Deploy" and "after Deploy". If the patch has been applied, the after-Deploy text is shown. The after-Deploy text includes "keep 10 mm thickness + add ribs" (「板厚10mm維持＋リブ追加」) and ends with the names of the Agents that consulted.

> - 警告は LLM を使わず、`rules.ts` の決まった規則で出す(R が 5 から 3 に変わったら発火)。文言も日英で事前に用意する。デモで誤検知を出さないため。
> - 規則は「Deploy 前」と「Deploy 後」の2つを持つ。パッチが適用済みなら Deploy 後の文言を出す。Deploy 後の文言は「板厚10mm維持＋リブ追加」を含み、末尾に協議した Agent の名前を添える。

### Factory steps 1–4 (LLM) / Factory の工程1〜4(LLM)

#### Calls / 呼び出し

- The client's `runner.ts` calls `POST /api/factory-step` for each step. Step 4's three (the Brain, Agent, and relationship plans) are called in parallel.
- The request body is only `{ step, lang, previous }`.
  - `step` is the step enum value. `lang` is `ja` or `en`. `previous` is the previous step's output
  - The server validates the body with zod and also caps its size (20 KB). `previous` is strictly validated against the previous step's schema, and extra fields are rejected
  - Regulation documents and prompts live only on the server and are never accepted from the client. This prevents arbitrary prompts from being sent in
- The server calls the OpenAI Responses API with `responses.parse` and `zodTextFormat` (`openai/helpers/zod`) and returns JSON that follows each step's zod schema.
- The model is switched with the environment variable `OPENAI_MODEL`. The default is `gpt-6.1-terra`. Reasoning effort is `low` (speed first).

> - クライアントの `runner.ts` が、工程ごとに `POST /api/factory-step` を呼ぶ。工程4の3つ(Brain・Agent・関係の計画)は並列に呼ぶ。
> - リクエストの本文は `{ step, lang, previous }` だけにする。
>   - `step` は工程の列挙値。`lang` は `ja` か `en`。`previous` は前の工程の出力
>   - サーバーは本文を zod で検証し、大きさにも上限(20 KB)を設ける。`previous` は前の工程のスキーマで厳密に検証し、余計な項目があれば拒否する
>   - 法規文書とプロンプトはサーバー側にだけ置き、クライアントからは受け取らない。任意のプロンプトを流されないようにするため
> - サーバーは OpenAI Responses API を `responses.parse` と `zodTextFormat`(`openai/helpers/zod`)で呼び、工程ごとの zod スキーマに沿った JSON を返す。
> - モデルは環境変数 `OPENAI_MODEL` で切り替える。既定値は `gpt-6.1-terra`。推論の強さは `low` にする(速さを優先)。

#### Passphrase (limiting who can call the LLM) / 合言葉(LLM を呼べる人を絞る)

- The LLM is actually called only when the app is opened by someone who knows the passphrase. This keeps third parties who open the public URL from consuming OpenAI credits.
- The passphrase is passed as `?live=<合言葉>`. When the client receives it, it moves it to sessionStorage and removes it from the URL. From then on, it is sent in the `x-demo-token` request header.
- The server checks it against the environment variable `DEMO_LIVE_TOKEN`.
  - If `DEMO_LIVE_TOKEN` is empty or unset, reject all requests (so that nothing gets through without a passphrase)
  - The comparison is constant-time
  - On a mismatch, return 403. The client does not wait and proceeds with the recorded outputs
- Status check: when a passphrase is present, call `step: "ping"` when the screen opens. `ping` does not call the LLM; it returns whether the passphrase matches, whether an API key is present, and the name of the model in use.
- Header display
  - Show LIVE only when `ping` confirms both the passphrase and the API key; otherwise show RECORDED. This lets you visually confirm before the demo that the LLM really works
  - Per-step LIVE / RECORDED is shown on each step's display. Even if only some steps become RECORDED, you can tell which ones

> - 実際に LLM を呼ぶのは、合言葉を知っている人が開いたときだけにする。公開した URL を第三者が開いても、OpenAI のクレジットを消費しないようにするため。
> - 合言葉は `?live=<合言葉>` で渡す。クライアントは受け取ったら sessionStorage に移し、URL からは消す。以後はリクエストヘッダー `x-demo-token` で送る。
> - サーバーは環境変数 `DEMO_LIVE_TOKEN` と照合する。
>   - `DEMO_LIVE_TOKEN` が空か未設定なら、すべてのリクエストを拒否する(合言葉なしで通ってしまうのを防ぐため)
>   - 比較は定数時間で行う
>   - 一致しなければ 403 を返す。クライアントは待たずに録画済み出力で進める
> - 状態確認: 合言葉があるときは、画面を開いた時点で `step: "ping"` を呼ぶ。`ping` は LLM を呼ばず、合言葉が一致するか、API キーがあるか、使うモデル名を返す。
> - ヘッダーの表示
>   - `ping` で合言葉と API キーの両方が確認できたときだけ LIVE、それ以外は RECORDED と出す。デモの前に、本当に LLM が動く状態か目で確かめられるようにするため
>   - 工程ごとの LIVE / RECORDED は各工程の表示で示す。一部の工程だけ RECORDED になった場合も、どれがそうか分かる

#### Inputs and outputs per step / 工程ごとの入力と出力

1. Regulation research: the input is the revised regulation document. The output is a list of key points
2. Diff inventory: the input is the old version, the revised version, and step 1's output. The output is a list of changes (clause, before, after, impact)
3. Goal setting: the input is step 2's output and the list of candidate update targets. The output is the Brain, Agent, and relationship update targets the LLM picked from the candidates, each with its post-update state and rationale
4. Planning (3 in parallel): the input is the part of step 3's output that each plan is responsible for. The output is a list of implementation steps

> 1. 法規調査: 入力は改定版の法規文書。出力は要点のリスト
> 2. 差分の棚卸し: 入力は旧版、改定版、工程1の出力。出力は変更点のリスト(条項・変更前・変更後・影響)
> 3. ゴール設定: 入力は工程2の出力と、更新対象の候補一覧。出力は、LLM が候補から選んだ Brain・Agent・関係の更新対象と、それぞれの更新後の状態・根拠
> 4. 計画(3並列): 入力は工程3の出力のうち、自分の担当分。出力は実装手順のリスト

#### The LLM picks update targets from candidates (kept consistent with what Deploy applies) / 更新対象は LLM が候補から選ぶ(Deploy の内容とそろえる)

- In step 3, the LLM decides what to update. However, it picks from a candidate list rather than writing freely.
  - Brain: candidate nodes to add (e.g., a few such as "UN-R100 revision" (「UN-R100 改定」), "Battery bracket design standard" (「電池ブラケット設計基準」), "CAE analysis conditions" (「CAE 解析条件」))
  - Agent: which of the 7 Agents to update
  - Relationships: candidate routes (an Agent pair and its direction)
  - In the schema, the values to pick are enums of the candidates. What the LLM writes is the selection, the post-update state, and the rationale
- The expected answer is the same combination as `patch-128.ts` (add "UN-R100 revision" (「UN-R100 改定」) to the Brain, update Regulatory to v1.1, route Regulatory → Structural).
- If the LLM's selection matches the expectation, its output is used as is (LIVE). If not, that step switches to the recorded output (RECORDED). This keeps the changes explained in the step log from disagreeing with the changes shown on the approval screen and in Deploy.
- Step 4's three plans each take on, as is, the targets decided in step 3.

> - 工程3では、どこを更新するかを LLM が決める。ただし自由記述ではなく、候補一覧から選ばせる。
>   - Brain: 追加するノードの候補(例: 「UN-R100 改定」「電池ブラケット設計基準」「CAE 解析条件」など数個)
>   - Agent: 7体のうち、更新する Agent
>   - 関係: 経路の候補(Agent の組と向き)
>   - スキーマでは、選ぶ値を候補の列挙値にする。LLM が書くのは、選択・更新後の状態・根拠
> - 想定する答えは `patch-128.ts` と同じ組み合わせ(Brain に「UN-R100 改定」を追加、法規認証を v1.1 に更新、経路 法規認証 → 構造設計)。
> - LLM の選択が想定と一致したら、その出力をそのまま使う(LIVE)。一致しなければ、その工程は録画済み出力に切り替える(RECORDED)。工程ログで説明した変更と、承認画面・Deploy で見せる変更が食い違わないようにするため。
> - 工程4の3つの計画は、工程3で決まった対象をそのまま担当する。

#### Fallback / フォールバック

- If any of the following happens, that step switches to the recorded output in `recorded/`. "RECORDED" is shown at the edge of the log.
  - There is no passphrase, or the server returned 403
  - The server has no API key
  - A step took longer than 20 seconds. The time is measured with an `AbortController` on the client side, which also stops the step if the network is down
  - The API returned an error
  - The output failed schema validation, or the update targets picked in step 3 do not match the expectation
  - The URL has `?offline=1` (for when the demo PC's connection is unreliable)
- Steps 1–4 also have a 60-second cap in total. If it is exceeded, all remaining steps proceed with recorded outputs.
- Step 4's three switch independently (just one may become RECORDED). Each step's display shows which plans are LIVE.
- The log shows the received JSON one line at a time, typewriter style (no streaming).

> - 次のどれかに当たったら、その工程は `recorded/` の録画済み出力に切り替える。ログの端に「RECORDED」と出す。
>   - 合言葉がない、またはサーバーが 403 を返した
>   - サーバーに API キーがない
>   - 1工程が 20 秒を超えた。時間はクライアント側の `AbortController` で計り、ネットワークが切れた場合もここで止める
>   - API がエラーを返した
>   - 出力がスキーマ検証に失敗した、または工程3で選んだ更新対象が想定と一致しない
>   - URL に `?offline=1` が付いている(デモ用PCで回線が不安なとき用)
> - 工程1〜4の合計にも 60 秒の上限を設ける。超えたら、残りの工程はすべて録画済み出力で進める。
> - 工程4の3つは、それぞれ別に切り替える(1つだけ RECORDED になることもある)。どの計画が LIVE かは各工程の表示で分かるようにする。
> - ログは届いた JSON を1行ずつタイプライター風に表示する(ストリーミングはしない)。

### Factory steps 5–9 (script) / Factory の工程5〜9(台本)

- `script.ts` holds each step's display duration and log text (Japanese and English).
  - Implement (1st pass)
  - QA fails: "No new-regulation warning appears on the R3 operation" (「R3 操作で新法規の警告が出ない」) → sent back to Implement
  - Implement (2nd pass)
  - QA passes: the reproduction test and 48 regression tests pass
- Before/After (step 7): no video files are used. The design screen is shrunk and shown side by side, the left in the pre-patch state and the right in the post-patch state, replaying the same operation per the script. The step table in `docs/spec.md` is also aligned with this form.
  - Shown side by side: CAD (a still image, to avoid adding more WebGL rendering), Brain, Agent network, warning panel
  - Replayed operation: change R5 → R3. The left shows the old warning, the right shows the new warning. The right also shows the signal flowing
  - Lets the approver confirm here ticket #128's goal (the same operation produces a different warning) and the three changes (Brain, Agent, route)
  - Step 7 succeeds after one full playback. Loop playback continues during `awaitingApproval`
- Approval (step 8): an "Approve and Deploy" (「承認して Deploy」) button shown with the approver (Head of Design). Pressing it marks steps 8 and 9 as success and applies `patch-128.ts` to the state.

> - `script.ts` に、工程ごとの表示時間とログ文言(日英)を持つ。
>   - 実装(1回目)
>   - QA 失敗: 「R3 操作で新法規の警告が出ない」→ 実装に差し戻す
>   - 実装(2回目)
>   - QA 成功: 再現テストと回帰テスト 48 件が通る
> - Before/After(工程7): 動画ファイルは使わない。設計画面を縮小して左右に並べ、左はパッチ適用前、右は適用後の状態で、同じ操作を台本どおりに再生する。`docs/spec.md` の工程表もこの形に合わせてある。
>   - 並べるもの: CAD(静止画。WebGL の描画を増やさないため)、Brain、Agent 網、警告パネル
>   - 再生する操作: R5 → R3 と変える。左は従来の警告、右は新しい警告が出る。右では信号が流れる様子も見せる
>   - チケット #128 のゴール(同じ操作で警告が変わる)と、3つの変更(Brain・Agent・経路)を、承認者がここで確かめられるようにする
>   - 1回通して再生したら工程7を成功にする。`awaitingApproval` の間はループ再生を続ける
> - 承認(工程8): 承認者(設計部長)を添えた「承認して Deploy」ボタン。押すと工程8と工程9が成功になり、`patch-128.ts` を状態に適用する。

### Effects on return / 戻ったときの演出

Shown with CSS animations, in the order given in `docs/spec.md`.

> `docs/spec.md` の順番どおりに、CSS のアニメーションで見せる。

1. The header chip
2. The Brain node appearing, and the line to it
3. The Regulatory Agent pulsing and updating to v1.1
4. The Regulatory → Structural route being drawn

> 1. ヘッダーのチップ
> 2. Brain ノードの出現と、そこへの線
> 3. 法規認証 Agent の脈打ちと v1.1 への更新
> 4. 法規認証 → 構造設計 の経路が引かれる

When the operation is repeated, the signal flows along the new route, and then the new warning is shown.

> 再操作では、新しい経路を信号が流れてから新しい警告を出す。

### Japanese/English switching / 日英切替

- Put a "key → { ja, en }" dictionary in `i18n/` and look it up with `useT()`. Fixed data (node names, Agent names, warning text) is also held as `{ ja, en }`.
- LLM steps generate in the language current at that moment. Recorded outputs have both Japanese and English.
- The screen opens in English by default and shows one language at a time. The language is changed with `?lang=ja` / `?lang=en` or the on-screen toggle button. The state is kept as is when switching.
- Disable language switching during `factoryRunning`. LIVE outputs stay in the language they were generated in, so switching midway would mix two languages in the log.

> - `i18n/` に「キー → { ja, en }」の辞書を置き、`useT()` で引く。固定データ(ノード名・Agent名・警告文)も `{ ja, en }` で持つ。
> - LLM の工程は、その時点の言語で生成する。録画済み出力は日英の両方を持つ。
> - 画面は既定で英語で開き、表示するのはどちらか一方の言語だけ。言語は `?lang=ja` / `?lang=en` か画面の切替ボタンで変える。切り替えても状態はそのまま。
> - `factoryRunning` の間は言語の切替を無効にする。LIVE の出力は生成した時点の言語で残るので、途中で切り替えるとログに2言語が混ざるため。

### Constraints for running offline / オフラインで動かすための制約

- Do not use features that load assets from the network at runtime. This includes drei's `<Environment preset>` and `<Text>` without a font specified.
- Screen fonts are placed in `public/fonts/` and loaded from there.

> - 実行時にネットワークから素材を読む機能は使わない。drei の `<Environment preset>` や、フォント指定なしの `<Text>` などが該当する。
> - 画面のフォントは `public/fonts/` に置いて読み込む。

### Handling the API key and environment variables / API キーと環境変数の扱い

- `OPENAI_API_KEY` and `DEMO_LIVE_TOKEN` are read only on the server side (the Vercel Function and the dev server). They are not included in the client bundle. Do not prefix them with `VITE_`.
- During development, a Vite plugin connects `/api/factory-step` to `server/factory/runStep.ts`.
  - Vite does not automatically pass `.env` values to server-side code. Call `loadEnv(mode, process.cwd(), '')` inside the plugin and put them into `process.env`
  - Load `runStep` with `server.ssrLoadModule`, and parse the request body as JSON yourself
- In production, `api/factory-step.ts` calls the same function. Follow these so it is built correctly as a Vercel function:
  - Vercel's function build reads the first `tsconfig.json` found walking up from `api/` (it does not read `tsconfig.server.json`). So place an `api/tsconfig.json` with settings suited to the function build. Do not use project references or path aliases
  - Keep `tsconfig.server.json` for local type checking
  - Add the `.js` extension to relative imports (to match ESM resolution)
  - Do not read the regulation documents as `.md` files; hold them as strings in `server/factory/regulations.ts`. This prevents them from being left out of the function's deployed bundle
- Creating the Vercel project and setting the environment variables `OPENAI_API_KEY`, `DEMO_LIVE_TOKEN`, and `OPENAI_MODEL` (optional) are done by the user (a person). This work is requested in milestone 1.

> - `OPENAI_API_KEY` と `DEMO_LIVE_TOKEN` はサーバー側(Vercel Function と開発サーバー)だけで読む。クライアントのバンドルには入れない。`VITE_` を付けない。
> - 開発中は、Vite のプラグインで `/api/factory-step` を `server/factory/runStep.ts` につなぐ。
>   - Vite はサーバー側のコードに `.env` の値を自動では渡さない。プラグインの中で `loadEnv(mode, process.cwd(), '')` を呼び、`process.env` に入れる
>   - `runStep` は `server.ssrLoadModule` で読み込み、リクエストの本文は自分で JSON として読む
> - 本番は `api/factory-step.ts` から同じ関数を呼ぶ。Vercel で関数として正しく組み立てられるよう、次を守る。
>   - Vercel の関数のビルドは、`api/` から上にたどって最初に見つかる `tsconfig.json` を読む(`tsconfig.server.json` は読まない)。そこで `api/tsconfig.json` を置き、関数のビルドに合う設定にする。project references とパスの別名は使わない
>   - `tsconfig.server.json` は、手元での型チェック用として残す
>   - 相対 import には `.js` の拡張子を付ける(ESM の解決に合わせる)
>   - 法規文書は `.md` をファイルとして読まず、`server/factory/regulations.ts` に文字列として持つ。関数の配布物に含まれないことを防ぐため
> - Vercel のプロジェクト作成と、環境変数 `OPENAI_API_KEY`・`DEMO_LIVE_TOKEN`・`OPENAI_MODEL`(任意)の設定は、利用者(人)が行う。マイルストーン1でこの作業を依頼する。

## Refactoring decision / リファクタ判断

Since this is built starting from no code, there is no refactoring of existing code. There is also no technical debt to split out into a separate plan.

> コードがない状態から作るので、既存コードのリファクタはない。別の計画に切り出す技術的負債もない。

## Milestones / Implementation steps / マイルストーン / 実装ステップ

Each step ends in a state where the demo can be run partway through with `npm run dev`.

> 各ステップは、その時点で `npm run dev` でデモを途中まで通せる状態で終える。

1. **Foundation**
   - Vite + React + TS scaffold, `.env.example`, `npm run dev / build / test`
   - An empty App with only the screen switching
   - Deploy to Vercel an `api/factory-step.ts` that only returns fixed JSON, and confirm the function works (ask the user to create the Vercel project and set the environment variables)
   - This function loads a small module from `server/` via a relative import with `.js`. Confirm here that cross-directory ESM imports and compilation with TypeScript 7 work on Vercel
2. **Design screen look**
   - Three-pane layout, header
   - CadViewer (flange, thickness slider, R5/R3)
   - BrainGraph and AgentNetwork (up to rendering the fixed data)
3. **From Reject to ticket issuance**
   - State machine `editing` – `ticketIssued`, and `reasonRecorded`
   - WarningCard, RejectReasons (including free text), TicketToast, header badge
4. **Run the Factory screen end to end on the script alone**
   - Pipeline, StepLog, BeforeAfter, ApprovalBar
   - Steps 1–4 also run on recorded outputs first
   - QA send-back, approval, Deploy (applying the patch)
5. **Connect steps 1–4 to the LLM**
   - `server/factory/`, `api/factory-step.ts`, the dev server plugin, the passphrase
   - The two regulation documents, prompts, schemas, fallback, LIVE / RECORDED display
   - Recorded outputs are saved by tidying up results actually generated by the LLM
6. **Effects on return, and the repeated operation**
   - `applyingUpdate` – `newWarning`
   - Signal animation, after-Deploy warning text
7. **Finishing**
   - Align the English text, restore from sessionStorage, reset
   - E2E tests, check the build and run offline, demo operations guide (`docs/demo-ops.md`). The guide also states what is LLM and what is scripted

> 1. **土台**
>    - Vite + React + TS のひな形、`.env.example`、`npm run dev / build / test`
>    - 画面の切替だけがある空の App
>    - 固定の JSON を返すだけの `api/factory-step.ts` を Vercel にデプロイし、関数が動くことを確かめる(利用者に Vercel プロジェクトの作成と環境変数の設定を依頼する)
>    - この関数は `server/` の小さなモジュールを `.js` 付きの相対 import で読み込む。ディレクトリをまたぐ ESM の import と、TypeScript 7 でのコンパイルが Vercel で通ることを、ここで確かめておく
> 2. **設計画面の見た目**
>    - 3分割のレイアウト、ヘッダー
>    - CadViewer(フランジ、板厚スライダー、R5/R3)
>    - BrainGraph と AgentNetwork(固定データの描画まで)
> 3. **Reject からチケット発行まで**
>    - 状態機械の `editing` 〜 `ticketIssued` と `reasonRecorded`
>    - WarningCard、RejectReasons(自由入力を含む)、TicketToast、ヘッダーのバッジ
> 4. **Factory 画面を台本だけで通す**
>    - Pipeline、StepLog、BeforeAfter、ApprovalBar
>    - 工程1〜4も、まず録画済み出力で流す
>    - QA の差し戻し、承認、Deploy(パッチの適用)
> 5. **工程1〜4を LLM につなぐ**
>    - `server/factory/`、`api/factory-step.ts`、開発サーバーのプラグイン、合言葉
>    - 法規文書2つ、プロンプト、スキーマ、フォールバック、LIVE / RECORDED の表示
>    - 録画済み出力は、実際に LLM で生成した結果を整えて保存する
> 6. **戻ったときの演出と、再操作**
>    - `applyingUpdate` 〜 `newWarning`
>    - 信号のアニメーション、Deploy 後の警告文言
> 7. **仕上げ**
>    - 英語の文言をそろえる、sessionStorage での復元、リセット
>    - E2E テスト、オフラインでのビルドと実行の確認、デモ手順書(`docs/demo-ops.md`)。手順書には、何が LLM で何が台本かも書く

## Verification / Acceptance criteria / 検証方法 / 受け入れ基準

### Automated tests / 自動テスト

- Vitest
  - State machine: transitions of all phases (including the `reasonRecorded` branch), and invalid actions do not change the state
  - Restore: restoring from state saved in the middle of a `running` step, `applyingUpdate`, or `consulting` still proceeds to the end
  - Patch application: after applying, one Brain node and one route are added, and the Regulatory Agent becomes v1.1
  - Warning rules: the text switches between before and after Deploy
  - Recorded outputs: every file satisfies its step's zod schema, step 3's selection matches `patch-128.ts`, and Japanese and English are both present and aligned
  - Server input validation: rejects an invalid `step`, a body over the limit, a `previous` that does not match the schema, a passphrase mismatch, and requests when `DEMO_LIVE_TOKEN` is unset
  - `ping`: correctly returns whether the passphrase and the API key are present, and does not call the LLM
  - Choosing the reason again: after `reasonRecorded`, R5 → R3 shows the warning again
  - i18n: keys match between the Japanese and English dictionaries
- Playwright (runs with `?offline=1`, so the result is the same every time)
  - Run demo flow 1–10 in `docs/spec.md` to the end, in Japanese and in English

> - Vitest
>   - 状態機械: 全 phase の遷移(`reasonRecorded` の分岐を含む)と、不正な操作で状態が変わらないこと
>   - 復元: `running` の工程、`applyingUpdate`、`consulting` の途中で保存した状態から復元しても、最後まで進めること
>   - パッチ適用: 適用後に Brain ノードが1つ、経路が1つ増え、法規認証 Agent が v1.1 になること
>   - 警告の規則: Deploy の前と後で文言が切り替わること
>   - 録画済み出力: 全ファイルが各工程の zod スキーマを満たし、工程3の選択が `patch-128.ts` と一致し、日英がそろっていること
>   - サーバーの入力検証: 不正な `step`、上限を超える本文、スキーマに合わない `previous`、合言葉の不一致、`DEMO_LIVE_TOKEN` が未設定のときのリクエストを拒否すること
>   - `ping`: 合言葉と API キーの有無を正しく返し、LLM を呼ばないこと
>   - 理由の選び直し: `reasonRecorded` のあと、R5 → R3 でもう一度警告が出ること
>   - i18n: 日英の辞書でキーが一致していること
> - Playwright(`?offline=1` で動かすので毎回同じ結果になる)
>   - `docs/spec.md` のデモの流れ1〜10を、日本語と英語でそれぞれ最後まで通す

### Manual checks (acceptance criteria) / 手動確認(受け入れ基準)

1. Opened with the passphrase and with the API key set, the header shows LIVE and steps 1–4 are filled with LLM output. Confirm on both the dev server and Vercel. The four steps finish within 60 seconds in total
2. Opened without the passphrase, with the API key removed, and with `?offline=1`: in each case the header shows RECORDED and the same flow runs to the end
3. On the demo PC with the network disconnected, opening the local build runs to the end
4. QA fails once, goes back to Implement, then succeeds
5. No Deploy until approved. The approve button shows the approver (Head of Design)
6. The update targets explained in the step log match the Before/After and post-Deploy screens. In Before/After, the same R5 → R3 operation produces different warnings on the left and right, and the three changes (Brain, Agent, route) are visible
7. On returning to the design screen, R is back to R5 and the 4-stage update effect plays in order
8. Selecting R3 again, the signal flows and then the new warning appears. The warning ends with the names of the Agents that consulted
9. Reloading midway resumes from the same scene. `Shift+R` returns to the start, and the passphrase remains. Typing an uppercase R in the reason's free-text field does not reset
10. The screen shows "Revision content is a demo assumption" (「改定内容はデモ用の想定」)
11. In the browser's developer tools, the client bundle contains neither the API key nor the correct passphrase value

> 1. 合言葉付きで開き、API キーを設定した状態で、ヘッダーが LIVE になり、工程1〜4が LLM の出力で埋まる。開発サーバーと Vercel の両方で確かめる。4工程の合計が 60 秒以内に終わる
> 2. 合言葉なしで開いた場合、API キーを外した場合、`?offline=1` の場合のそれぞれで、ヘッダーが RECORDED になり、同じ流れが最後まで通る
> 3. デモ用PCでネットワークを切った状態で、ローカルのビルドを開き、最後まで通る
> 4. QA で1回失敗し、実装に戻ってから成功する
> 5. 承認するまで Deploy しない。承認ボタンに承認者(設計部長)が出ている
> 6. 工程ログで説明した更新対象と、Before/After・Deploy 後の画面が一致している。Before/After で、同じ R5 → R3 の操作に対して左右の警告が違い、Brain・Agent・経路の3つの変更が見える
> 7. 設計画面に戻ると、R が R5 に戻り、4段階の更新演出が順に出る
> 8. もう一度 R3 にすると、信号が流れてから新しい警告が出る。警告の末尾に協議した Agent の名前がある
> 9. 途中で再読み込みしても、同じ場面から再開できる。`Shift+R` で最初に戻り、合言葉は残る。理由の自由入力欄で大文字の R を打ってもリセットされない
> 10. 画面に「改定内容はデモ用の想定」と表示されている
> 11. ブラウザの開発者ツールで、クライアントのバンドルに API キーも合言葉の正解値も含まれていない

## Anticipated risks / Edge cases / 想定リスク・エッジケース

| Risk<br>リスク | Mitigation<br>対策 |
|---|---|
| An unstable connection on the day makes the LLM slow or fail<br>本番の回線が不安定で LLM が遅い・落ちる | Cap each step at 20 seconds and steps 1–4 at 60 seconds in total, and switch to recorded outputs when exceeded. `?offline=1` runs on recorded outputs from the start<br>工程ごとに 20 秒、工程1〜4の合計で 60 秒を上限にし、超えたら録画済み出力に切り替える。`?offline=1` で最初から録画済みで流す |
| LLM output disagrees with what Deploy applies<br>LLM の出力が Deploy の内容と食い違う | In step 3, have it pick from candidates, and switch to recorded output if it does not match the expectation. Deploy uses a fixed patch<br>工程3では候補から選ばせ、想定と一致しなければ録画済み出力に切り替える。Deploy は固定のパッチで行う |
| On the day, it is RECORDED when it was meant to be LIVE<br>本番で LIVE のつもりが RECORDED になっている | Call `ping` when the screen opens and show LIVE / RECORDED in the header. Resetting does not clear the passphrase<br>画面を開いた時点で `ping` を呼び、ヘッダーに LIVE / RECORDED を出す。リセットしても合言葉は消さない |
| Third parties use the LLM through the public URL<br>公開した URL から第三者に LLM を使われる | The LLM is not called without the passphrase. The server accepts only step enum values and never accepts prompts or regulation documents from outside<br>合言葉がないと LLM を呼ばない。サーバーは工程の列挙値だけを受け取り、プロンプトや法規文書を外から受け取らない |
| The dev server cannot read the API key and silently runs on recorded outputs<br>開発サーバーで API キーが読めず、気づかないまま録画済みで動く | The plugin reads `.env` explicitly. Confirm with the header's LIVE / RECORDED<br>プラグインで `.env` を明示的に読む。ヘッダーの LIVE / RECORDED で確かめる |
| The function build fails on Vercel<br>Vercel で関数の組み立てに失敗する | Deploy a minimal function in milestone 1 to confirm. Handle tsconfig, import extensions, and how the regulation documents are held as described in the approach above<br>マイルストーン1で最小の関数をデプロイして確かめる。tsconfig・import の拡張子・法規文書の持ち方を上の方針どおりにする |
| A reload during the demo loses the state or gets stuck<br>デモ中の再読み込みで状態が消える・止まる | Save to sessionStorage, and redo in-progress steps and effects before advancing<br>sessionStorage に保存し、途中の工程や演出はやり直してから進める |
| There is no network at the venue<br>会場にネットワークがない | Do not use assets loaded from outside at runtime. Do a full run-through with the network disconnected in advance<br>実行時に外部から読む素材を使わない。ネットワークを切った状態で通しを確認しておく |
| 3D rendering is heavy<br>3D の描画が重い | Use only primitive shapes, with no shadows or post-processing<br>形状は基本形状だけにし、影や後処理を使わない |
| Judges ask "Is it really learning?"<br>審査員から「本当に学習しているのか」と聞かれる | Write in `docs/demo-ops.md` what is real and what is scripted, so you can answer that steps 5–7 are staged<br>工程5〜7は演出だと答えられるよう、`docs/demo-ops.md` に何が本物で何が台本かを書いておく |
| Misunderstanding from using a real regulation name<br>実在の法規名を使うことへの誤解 | State "demo assumption" (「デモ用の想定」) clearly in the regulation documents and on screen<br>法規文書と画面に「デモ用の想定」と明記する |

## Environment-specific values / 環境固有値

| Item<br>項目 | Value<br>値 | Source<br>確認元 |
|---|---|---|
| Node | v22.23.4 | `node -v` on this PC (2026-12-05)<br>このPCで `node -v`(2026-12-05) |
| npm | 10.9.9 | `npm -v` on this PC<br>このPCで `npm -v` |
| Vite's Node requirement<br>Vite の Node 要件 | `^20.19.0 \|\| >=22.12.0` (satisfied)<br>`^20.19.0 \|\| >=22.12.0`(満たしている) | `npm view vite@8.4.1 engines` |
| Latest versions of key packages<br>主要パッケージの最新版 | openai 7.71.0、vite 8.4.1、react / react-dom 19.3.1、typescript 7.0.2、three 0.187.0、@react-three/fiber 9.8.2、@react-three/drei 10.7.9、zod 4.6.7、vitest 5.1.2、@vitejs/plugin-react 6.3.1、@playwright/test 1.65.2 | `npm view <pkg> version`(2026-12-05) |
| @react-three/fiber's React requirement<br>@react-three/fiber の React 要件 | `>=19 <19.4` (satisfied by react 19.3.1)<br>`>=19 <19.4`(react 19.3.1 で満たす) | `npm view @react-three/fiber@9.8.2 peerDependencies` |
| openai's zod requirement<br>openai の zod 要件 | `^3.25 \|\| ^4.0` (satisfied by zod 4.6.7)<br>`^3.25 \|\| ^4.0`(zod 4.6.7 で満たす) | `npm view openai@7.71.0 peerDependencies` |
| Where the zod helper is imported from<br>zod 用ヘルパーの読み込み元 | `openai/helpers/zod` (the package's exports include `./helpers/*`)<br>`openai/helpers/zod`(パッケージの exports に `./helpers/*` がある) | `npm view openai@7.71.0 exports` |
| OpenAI's recommended API<br>OpenAI の推奨 API | Responses API (structured output uses `json_schema` in `text.format`)<br>Responses API(構造化出力は `text.format` に `json_schema`) | The migrate-to-responses and structured-outputs guides on developers.openai.com (2026-12-05)<br>developers.openai.com の migrate-to-responses と structured-outputs の各ガイド(2026-12-05) |
| Default value of `OPENAI_MODEL`<br>`OPENAI_MODEL` の既定値 | `gpt-6.1-terra`. Supports structured output and the Responses API. Reasoning effort can be chosen from none to max<br>`gpt-6.1-terra`。構造化出力と Responses API に対応。推論の強さは none〜max から選べる | developers.openai.com/api/docs/models/gpt-6.1-terra(2026-12-05) |
| Environment variable name for the API key<br>API キーの環境変数名 | `OPENAI_API_KEY` (read automatically by the SDK)<br>`OPENAI_API_KEY`(SDK が自動で読む) | developers.openai.com/api/docs/libraries |
| Environment variable name for the passphrase<br>合言葉の環境変数名 | `DEMO_LIVE_TOKEN` (a name newly defined in this plan)<br>`DEMO_LIVE_TOKEN`(この計画で新しく決める名前) | — |
| Whether `OPENAI_API_KEY` and `DEMO_LIVE_TOKEN` are set<br>`OPENAI_API_KEY`・`DEMO_LIVE_TOKEN` の設定状況 | Not set (no env file in this repository yet; no Vercel project created yet either)<br>未設定(このリポジトリに env ファイルはまだない。Vercel プロジェクトも未作成) | — |
| How Vercel turns `api/*.ts` into functions<br>Vercel で `api/*.ts` を関数にする仕組み | Even in a Vite project, `api/` at the root becomes Node functions<br>Vite のプロジェクトでも、直下の `api/` は Node の関数になる | vercel.com/docs/functions/runtimes/node-js |
| Git remote<br>Git リモート | `git@github.com:c0mpiled-next-roots/company-intelligence.git` | `git remote -v` |
| Vercel CLI | Not installed<br>未インストール | `vercel --version` fails<br>`vercel --version` が失敗 |
