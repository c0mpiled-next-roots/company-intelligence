# 実装計画: SenpAI「Own Your Intelligence」デモアプリ

## 目的 / 背景

`docs/spec.md` で決めたデモを、このリポジトリで一から作る。
設計者がAIの警告を Reject し、理由に「法規が変わった」を選ぶとチケットが発行される。Software Factory がチケットをきっかけに工程を流し、Company Brain・Agent・Agent同士の関係を更新する。設計画面に戻ると更新が反映され、同じ操作で警告が変わる。この一連をハッカソンの審査で、確実に・繰り返し見せられることが目的。

## 現状の理解

- リポジトリにあるのは `README.md` と `docs/spec.md` だけ。コードはない。
- 実行環境(このPC): Node v22.23.4、npm 10.9.9。pnpm は使えない(corepack が失敗する)ので npm を使う。
- リモート: `git@github.com:c0mpiled-next-roots/company-intelligence.git`。Vercel CLI は未インストールで、Vercel プロジェクトもまだない。

## 要件・スコープ

### スコープ内

1. 設計画面(`docs/spec.md` の「1. 設計画面」。見た目の詳細は下の「画面の見た目」)
   - 3D の CAD ビュー: フランジ、板厚スライダー(初期値 10 mm)、R5/R3 切替
   - Company Brain の知識グラフ
   - 脳型の Agent 網(3部門・7体)
   - ヘッダー: 部品情報、チケットのバッジ、言語切替、LIVE / RECORDED の表示
2. 警告 → Reject → 理由の選択 → チケット #128 発行
   - 理由の選択肢は3つと自由入力欄
   - チケットを発行するのは「法規が変わった」のときだけ。それ以外は「記録しました」のトーストを出して終わる
3. Factory 画面(`docs/spec.md` の「2. Software Factory 画面」と工程表)
   - 9工程を GitHub Actions 風に表示する。工程の状態は 待機 / 実行中 / 成功 / 失敗 / 承認待ち の5つ
   - 工程1〜4(法規調査・差分の棚卸し・ゴール設定・3並列の計画)は OpenAI API で実際に動かす
   - 工程5〜7(実装・QA・Before/After)は台本どおりに再生する。QA で1回失敗し、実装に差し戻す演出を含む
   - 工程8〜9: 承認者(設計部長)の承認ボタンで Deploy する
4. 設計画面に戻ったときの更新演出と、再操作で変わる警告(`docs/spec.md` の「設計画面に戻ったときの演出」)
5. 日本語と英語の切替(画面の文言、固定データ、録画済みのLLM出力の全部)
6. API キーがなくても、合言葉がなくても、ネットワークが切れていても、最後まで通るフォールバック
7. Vercel へのデプロイと、デモ用PCでのローカル起動手順

### スコープ外

- 本物の CAD ファイル(STEP/STL)の読み込み。フランジは three.js の基本形状で作る
- 実在する法規の正確な条文。法規文書はデモ用の要約として書き、画面に「改定内容はデモ用の想定」と出す
- Web 検索。法規調査は、サーバーに置いた法規文書を LLM が読む形にする
- オープンモデルのローカル実行や、本物の学習(LoRA など)
- 工程5〜7の本物の実行(コード生成・テスト実行・動画の録画)
- ログイン、DB、複数ユーザー、チケットの永続化
- 「法規が変わった」以外の理由からチケットを作る流れ

## 設計方針

### 技術スタック

| 用途 | 採用 | 理由 |
|---|---|---|
| ビルド | Vite 8 | 起動が速く、Vercel にそのまま載る |
| UI | React 19 + TypeScript | Factory 画面の状態(工程・ログ・差し戻し)を部品で扱える |
| 3D | three.js + @react-three/fiber + @react-three/drei | React の中で宣言的に3Dを書ける |
| グラフ(Brain・Agent網) | 自前の SVG コンポーネント | ノードは十数個で位置は固定。光る・線が伸びる・信号が流れるといった演出を CSS で細かく制御したい |
| LLM | OpenAI Responses API(npm `openai` v7)+ zod | 構造化出力(JSON スキーマ)で各工程の出力の形を固定する |
| 状態管理 | React の `useReducer` + Context | デモの進行は1本の状態機械で表せる。外部ライブラリは入れない |
| テスト | Vitest(ロジック)+ Playwright(E2E) | デモの1本道を自動で通しで確認する |

### ディレクトリ構成(リポジトリ直下に置く)

```
index.html
package.json / vite.config.ts
tsconfig.json                # クライアント用(src/)
tsconfig.server.json         # api/ と server/ の手元での型チェック用
.env.example                 # 変数名だけを書く
api/factory-step.ts          # Vercel Function(本番)
api/tsconfig.json            # Vercel の関数のビルドが読む設定
server/factory/              # 工程1〜4の処理本体。api と開発サーバーの両方から使う
  prompts.ts / schemas.ts / runStep.ts / auth.ts
  regulations.ts             # 法規文書2つ(旧版・改定版)を文字列として持つ
src/
  main.tsx / App.tsx         # 画面の切替(設計 ⇄ Factory)
  state/demo.ts              # デモの状態機械(reducer)
  state/persist.ts           # sessionStorage への保存と復元
  i18n/                      # 辞書と useT()
  data/                      # 固定データ
    brain.ts / agents.ts / rules.ts / ticket.ts / patch-128.ts
    recorded/step1.json … step4c.json   # 工程1〜4の録画済み出力(ja/en)
  components/                # Header, BrainGraph, AgentNetwork
  screens/design/            # CadViewer, ParamPanel, WarningCard, RejectReasons, TicketToast
  screens/factory/           # Pipeline, StepLog, BeforeAfter, ApprovalBar
  factory/runner.ts          # 工程を順に進めるクライアント側の進行役
  factory/script.ts          # 工程5〜7の台本
public/fonts/                # 画面で使うフォント(CDN から読まない)
tests/unit/ / tests/e2e/
```

### 画面の見た目

見た目の基準はこの節とする。外部のコードや素材は持ち込まない。

- 配色はダークテーマ。背景はほぼ黒、パネルは一段明るい紺、強調色は青
- 設計画面のレイアウト: 左に CAD(横幅の約6割)、右を上下に分けて、上に Brain、下に Agent 網
- CAD の左上に、板厚スライダーと R5/R3 の切替を載せた小さなパネル。`docs/spec.md` の「R部の選択」はこの切替で表す。警告・理由の選択・チケットのトーストは、CAD の下側に重ねて出す
- Brain: ノードは種類で色を分ける(部品=青、世代=灰、改訂=アンバー、文書=緑、新規ノード=緑の太枠)
- Agent 網: 部門を点線の円で囲んだ島にする(設計本部=青、ものづくり=紫、ガバナンス=ティール)。新しい経路はアンバーの太線で、信号が流れるアニメーションを付ける
- Factory 画面: 上段に工程の並び(工程4は3つを縦に並べる)、下段に選択中の工程の出力ログ。承認ボタンは承認者の役職(設計部長)を添えて出す

### 固定データ

- Brain の初期状態: 部品 FLG-SUS-001、世代(2020年モデル・2025年モデル)、改訂 △R5→R3、不具合報告書 FLG-2019-10 を含める。新しく追加する「UN-R100 改定」ノードは △R5→R3 とつなぐ
- Agent の初期状態: `docs/spec.md` の7体。法規認証は v1.0。法規認証 → 構造設計 の経路はまだない
- パラメータの初期値: 板厚 10 mm、R5
- `patch-128.ts`(Deploy で適用する変更): Brain ノードを1つ追加、法規認証を v1.1 に更新、法規認証 → 構造設計 の経路を追加

### デモの状態機械(`src/state/demo.ts`)

画面と演出の段階を1つの状態で持つ。`phase` は次の順に進む。

| phase | 画面 | 次に進む操作 |
|---|---|---|
| `editing` | 設計画面 | R3 を選ぶ(パッチ適用前なら `warned`、適用後なら `consulting`) |
| `warned` | 過去不具合の警告 | Reject。「R5に戻す」なら R5 に戻して `editing` |
| `askingReason` | 理由の選択肢 | 「法規が変わった」なら `ticketIssued`。それ以外か自由入力だけなら `reasonRecorded` |
| `reasonRecorded` | 「記録しました」のトースト | 自動で `editing` に戻る。R は R3 のまま。チケットが出るまでは、次に R5 → R3 と変えたときに警告をもう一度出す(理由を選び直せるようにするため) |
| `ticketIssued` | チケット #128 のトースト | 「Software Factory で開く」 |
| `factoryRunning` | Factory 画面。工程1〜7が進む。工程7は Before/After を1回通して再生したら成功 | 工程8が承認待ちになると自動で次へ |
| `awaitingApproval` | Before/After のループ再生と承認ボタン | 承認 |
| `deployed` | 工程9が成功。Deploy 完了の表示 | 「設計画面に戻る」 |
| `applyingUpdate` | 戻ったときの更新演出(約3秒)。入った時点で R を R5 に戻す | 自動で `updated` |
| `updated` | 更新後の設計画面 | R3 を選ぶ |
| `consulting` | 新しい経路に信号が流れる(約1.5秒) | 自動で `newWarning` |
| `newWarning` | 新しい警告 | 終わり |

- 工程ごとの状態(`pending` / `running` / `success` / `failed` / `waiting`)と、各工程の出力と、その出力が LIVE か RECORDED かも同じ状態に持つ。
- Brain と Agent 網は「初期データ + 適用済みパッチ」で描く。Deploy したときに `patch-128.ts` を適用する。
- 状態は sessionStorage に保存する。デモ中にうっかり再読み込みしても、同じ場面から再開できるようにするため。復元するときは次のように扱う。
  - `running` のまま保存された工程は `pending` に戻し、その工程から進め直す
  - 時間で進む phase(`applyingUpdate`・`consulting`)は、演出を最初からやり直してから次へ進む
  - `reasonRecorded` のトーストは出し直さず、`editing` に戻す
- リセット: `?reset=1` か `Shift+R` で `editing` の初期状態に戻す。
  - 文字入力欄にフォーカスがあるときは `Shift+R` を無視する
  - リセットしても、sessionStorage の合言葉は消さない。リハーサルのあとに、気づかないまま RECORDED になるのを防ぐため
  - `?reset=1` は適用したら `history.replaceState` で URL から消す。以後の再読み込みでリセットが繰り返されないようにするため

### 警告の出し方

- 警告は LLM を使わず、`rules.ts` の決まった規則で出す(R が 5 から 3 に変わったら発火)。文言も日英で事前に用意する。デモで誤検知を出さないため。
- 規則は「Deploy 前」と「Deploy 後」の2つを持つ。パッチが適用済みなら Deploy 後の文言を出す。Deploy 後の文言は「板厚10mm維持＋リブ追加」を含み、末尾に協議した Agent の名前を添える。

### Factory の工程1〜4(LLM)

#### 呼び出し

- クライアントの `runner.ts` が、工程ごとに `POST /api/factory-step` を呼ぶ。工程4の3つ(Brain・Agent・関係の計画)は並列に呼ぶ。
- リクエストの本文は `{ step, lang, previous }` だけにする。
  - `step` は工程の列挙値。`lang` は `ja` か `en`。`previous` は前の工程の出力
  - サーバーは本文を zod で検証し、大きさにも上限(20 KB)を設ける。`previous` は前の工程のスキーマで厳密に検証し、余計な項目があれば拒否する
  - 法規文書とプロンプトはサーバー側にだけ置き、クライアントからは受け取らない。任意のプロンプトを流されないようにするため
- サーバーは OpenAI Responses API を `responses.parse` と `zodTextFormat`(`openai/helpers/zod`)で呼び、工程ごとの zod スキーマに沿った JSON を返す。
- モデルは環境変数 `OPENAI_MODEL` で切り替える。既定値は `gpt-6.1-terra`。推論の強さは `low` にする(速さを優先)。

#### 合言葉(LLM を呼べる人を絞る)

- 実際に LLM を呼ぶのは、合言葉を知っている人が開いたときだけにする。公開した URL を第三者が開いても、OpenAI のクレジットを消費しないようにするため。
- 合言葉は `?live=<合言葉>` で渡す。クライアントは受け取ったら sessionStorage に移し、URL からは消す。以後はリクエストヘッダー `x-demo-token` で送る。
- サーバーは環境変数 `DEMO_LIVE_TOKEN` と照合する。
  - `DEMO_LIVE_TOKEN` が空か未設定なら、すべてのリクエストを拒否する(合言葉なしで通ってしまうのを防ぐため)
  - 比較は定数時間で行う
  - 一致しなければ 403 を返す。クライアントは待たずに録画済み出力で進める
- 状態確認: 合言葉があるときは、画面を開いた時点で `step: "ping"` を呼ぶ。`ping` は LLM を呼ばず、合言葉が一致するか、API キーがあるか、使うモデル名を返す。
- ヘッダーの表示
  - `ping` で合言葉と API キーの両方が確認できたときだけ LIVE、それ以外は RECORDED と出す。デモの前に、本当に LLM が動く状態か目で確かめられるようにするため
  - 工程ごとの LIVE / RECORDED は各工程の表示で示す。一部の工程だけ RECORDED になった場合も、どれがそうか分かる

#### 工程ごとの入力と出力

1. 法規調査: 入力は改定版の法規文書。出力は要点のリスト
2. 差分の棚卸し: 入力は旧版、改定版、工程1の出力。出力は変更点のリスト(条項・変更前・変更後・影響)
3. ゴール設定: 入力は工程2の出力と、更新対象の候補一覧。出力は、LLM が候補から選んだ Brain・Agent・関係の更新対象と、それぞれの更新後の状態・根拠
4. 計画(3並列): 入力は工程3の出力のうち、自分の担当分。出力は実装手順のリスト

#### 更新対象は LLM が候補から選ぶ(Deploy の内容とそろえる)

- 工程3では、どこを更新するかを LLM が決める。ただし自由記述ではなく、候補一覧から選ばせる。
  - Brain: 追加するノードの候補(例: 「UN-R100 改定」「電池ブラケット設計基準」「CAE 解析条件」など数個)
  - Agent: 7体のうち、更新する Agent
  - 関係: 経路の候補(Agent の組と向き)
  - スキーマでは、選ぶ値を候補の列挙値にする。LLM が書くのは、選択・更新後の状態・根拠
- 想定する答えは `patch-128.ts` と同じ組み合わせ(Brain に「UN-R100 改定」を追加、法規認証を v1.1 に更新、経路 法規認証 → 構造設計)。
- LLM の選択が想定と一致したら、その出力をそのまま使う(LIVE)。一致しなければ、その工程は録画済み出力に切り替える(RECORDED)。工程ログで説明した変更と、承認画面・Deploy で見せる変更が食い違わないようにするため。
- 工程4の3つの計画は、工程3で決まった対象をそのまま担当する。

#### フォールバック

- 次のどれかに当たったら、その工程は `recorded/` の録画済み出力に切り替える。ログの端に「RECORDED」と出す。
  - 合言葉がない、またはサーバーが 403 を返した
  - サーバーに API キーがない
  - 1工程が 20 秒を超えた。時間はクライアント側の `AbortController` で計り、ネットワークが切れた場合もここで止める
  - API がエラーを返した
  - 出力がスキーマ検証に失敗した、または工程3で選んだ更新対象が想定と一致しない
  - URL に `?offline=1` が付いている(デモ用PCで回線が不安なとき用)
- 工程1〜4の合計にも 60 秒の上限を設ける。超えたら、残りの工程はすべて録画済み出力で進める。
- 工程4の3つは、それぞれ別に切り替える(1つだけ RECORDED になることもある)。どの計画が LIVE かは各工程の表示で分かるようにする。
- ログは届いた JSON を1行ずつタイプライター風に表示する(ストリーミングはしない)。

### Factory の工程5〜9(台本)

- `script.ts` に、工程ごとの表示時間とログ文言(日英)を持つ。
  - 実装(1回目)
  - QA 失敗: 「R3 操作で新法規の警告が出ない」→ 実装に差し戻す
  - 実装(2回目)
  - QA 成功: 再現テストと回帰テスト 48 件が通る
- Before/After(工程7): 動画ファイルは使わない。設計画面を縮小して左右に並べ、左はパッチ適用前、右は適用後の状態で、同じ操作を台本どおりに再生する。`docs/spec.md` の工程表もこの形に合わせてある。
  - 並べるもの: CAD(静止画。WebGL の描画を増やさないため)、Brain、Agent 網、警告パネル
  - 再生する操作: R5 → R3 と変える。左は従来の警告、右は新しい警告が出る。右では信号が流れる様子も見せる
  - チケット #128 のゴール(同じ操作で警告が変わる)と、3つの変更(Brain・Agent・経路)を、承認者がここで確かめられるようにする
  - 1回通して再生したら工程7を成功にする。`awaitingApproval` の間はループ再生を続ける
- 承認(工程8): 承認者(設計部長)を添えた「承認して Deploy」ボタン。押すと工程8と工程9が成功になり、`patch-128.ts` を状態に適用する。

### 戻ったときの演出

`docs/spec.md` の順番どおりに、CSS のアニメーションで見せる。

1. ヘッダーのチップ
2. Brain ノードの出現と、そこへの線
3. 法規認証 Agent の脈打ちと v1.1 への更新
4. 法規認証 → 構造設計 の経路が引かれる

再操作では、新しい経路を信号が流れてから新しい警告を出す。

### 日英切替

- `i18n/` に「キー → { ja, en }」の辞書を置き、`useT()` で引く。固定データ(ノード名・Agent名・警告文)も `{ ja, en }` で持つ。
- LLM の工程は、その時点の言語で生成する。録画済み出力は日英の両方を持つ。
- 言語は `?lang=en` か画面の切替ボタンで変える。切り替えても状態はそのまま。
- `factoryRunning` の間は言語の切替を無効にする。LIVE の出力は生成した時点の言語で残るので、途中で切り替えるとログに2言語が混ざるため。

### オフラインで動かすための制約

- 実行時にネットワークから素材を読む機能は使わない。drei の `<Environment preset>` や、フォント指定なしの `<Text>` などが該当する。
- 画面のフォントは `public/fonts/` に置いて読み込む。

### API キーと環境変数の扱い

- `OPENAI_API_KEY` と `DEMO_LIVE_TOKEN` はサーバー側(Vercel Function と開発サーバー)だけで読む。クライアントのバンドルには入れない。`VITE_` を付けない。
- 開発中は、Vite のプラグインで `/api/factory-step` を `server/factory/runStep.ts` につなぐ。
  - Vite はサーバー側のコードに `.env` の値を自動では渡さない。プラグインの中で `loadEnv(mode, process.cwd(), '')` を呼び、`process.env` に入れる
  - `runStep` は `server.ssrLoadModule` で読み込み、リクエストの本文は自分で JSON として読む
- 本番は `api/factory-step.ts` から同じ関数を呼ぶ。Vercel で関数として正しく組み立てられるよう、次を守る。
  - Vercel の関数のビルドは、`api/` から上にたどって最初に見つかる `tsconfig.json` を読む(`tsconfig.server.json` は読まない)。そこで `api/tsconfig.json` を置き、関数のビルドに合う設定にする。project references とパスの別名は使わない
  - `tsconfig.server.json` は、手元での型チェック用として残す
  - 相対 import には `.js` の拡張子を付ける(ESM の解決に合わせる)
  - 法規文書は `.md` をファイルとして読まず、`server/factory/regulations.ts` に文字列として持つ。関数の配布物に含まれないことを防ぐため
- Vercel のプロジェクト作成と、環境変数 `OPENAI_API_KEY`・`DEMO_LIVE_TOKEN`・`OPENAI_MODEL`(任意)の設定は、利用者(人)が行う。マイルストーン1でこの作業を依頼する。

## リファクタ判断

コードがない状態から作るので、既存コードのリファクタはない。別の計画に切り出す技術的負債もない。

## マイルストーン / 実装ステップ

各ステップは、その時点で `npm run dev` でデモを途中まで通せる状態で終える。

1. **土台**
   - Vite + React + TS のひな形、`.env.example`、`npm run dev / build / test`
   - 画面の切替だけがある空の App
   - 固定の JSON を返すだけの `api/factory-step.ts` を Vercel にデプロイし、関数が動くことを確かめる(利用者に Vercel プロジェクトの作成と環境変数の設定を依頼する)
   - この関数は `server/` の小さなモジュールを `.js` 付きの相対 import で読み込む。ディレクトリをまたぐ ESM の import と、TypeScript 7 でのコンパイルが Vercel で通ることを、ここで確かめておく
2. **設計画面の見た目**
   - 3分割のレイアウト、ヘッダー
   - CadViewer(フランジ、板厚スライダー、R5/R3)
   - BrainGraph と AgentNetwork(固定データの描画まで)
3. **Reject からチケット発行まで**
   - 状態機械の `editing` 〜 `ticketIssued` と `reasonRecorded`
   - WarningCard、RejectReasons(自由入力を含む)、TicketToast、ヘッダーのバッジ
4. **Factory 画面を台本だけで通す**
   - Pipeline、StepLog、BeforeAfter、ApprovalBar
   - 工程1〜4も、まず録画済み出力で流す
   - QA の差し戻し、承認、Deploy(パッチの適用)
5. **工程1〜4を LLM につなぐ**
   - `server/factory/`、`api/factory-step.ts`、開発サーバーのプラグイン、合言葉
   - 法規文書2つ、プロンプト、スキーマ、フォールバック、LIVE / RECORDED の表示
   - 録画済み出力は、実際に LLM で生成した結果を整えて保存する
6. **戻ったときの演出と、再操作**
   - `applyingUpdate` 〜 `newWarning`
   - 信号のアニメーション、Deploy 後の警告文言
7. **仕上げ**
   - 英語の文言をそろえる、sessionStorage での復元、リセット
   - E2E テスト、オフラインでのビルドと実行の確認、デモ手順書(`docs/demo-ops.md`)。手順書には、何が LLM で何が台本かも書く

## 検証方法 / 受け入れ基準

### 自動テスト

- Vitest
  - 状態機械: 全 phase の遷移(`reasonRecorded` の分岐を含む)と、不正な操作で状態が変わらないこと
  - 復元: `running` の工程、`applyingUpdate`、`consulting` の途中で保存した状態から復元しても、最後まで進めること
  - パッチ適用: 適用後に Brain ノードが1つ、経路が1つ増え、法規認証 Agent が v1.1 になること
  - 警告の規則: Deploy の前と後で文言が切り替わること
  - 録画済み出力: 全ファイルが各工程の zod スキーマを満たし、工程3の選択が `patch-128.ts` と一致し、日英がそろっていること
  - サーバーの入力検証: 不正な `step`、上限を超える本文、スキーマに合わない `previous`、合言葉の不一致、`DEMO_LIVE_TOKEN` が未設定のときのリクエストを拒否すること
  - `ping`: 合言葉と API キーの有無を正しく返し、LLM を呼ばないこと
  - 理由の選び直し: `reasonRecorded` のあと、R5 → R3 でもう一度警告が出ること
  - i18n: 日英の辞書でキーが一致していること
- Playwright(`?offline=1` で動かすので毎回同じ結果になる)
  - `docs/spec.md` のデモの流れ1〜10を、日本語と英語でそれぞれ最後まで通す

### 手動確認(受け入れ基準)

1. 合言葉付きで開き、API キーを設定した状態で、ヘッダーが LIVE になり、工程1〜4が LLM の出力で埋まる。開発サーバーと Vercel の両方で確かめる。4工程の合計が 60 秒以内に終わる
2. 合言葉なしで開いた場合、API キーを外した場合、`?offline=1` の場合のそれぞれで、ヘッダーが RECORDED になり、同じ流れが最後まで通る
3. デモ用PCでネットワークを切った状態で、ローカルのビルドを開き、最後まで通る
4. QA で1回失敗し、実装に戻ってから成功する
5. 承認するまで Deploy しない。承認ボタンに承認者(設計部長)が出ている
6. 工程ログで説明した更新対象と、Before/After・Deploy 後の画面が一致している。Before/After で、同じ R5 → R3 の操作に対して左右の警告が違い、Brain・Agent・経路の3つの変更が見える
7. 設計画面に戻ると、R が R5 に戻り、4段階の更新演出が順に出る
8. もう一度 R3 にすると、信号が流れてから新しい警告が出る。警告の末尾に協議した Agent の名前がある
9. 途中で再読み込みしても、同じ場面から再開できる。`Shift+R` で最初に戻り、合言葉は残る。理由の自由入力欄で大文字の R を打ってもリセットされない
10. 画面に「改定内容はデモ用の想定」と表示されている
11. ブラウザの開発者ツールで、クライアントのバンドルに API キーも合言葉の正解値も含まれていない

## 想定リスク・エッジケース

| リスク | 対策 |
|---|---|
| 本番の回線が不安定で LLM が遅い・落ちる | 工程ごとに 20 秒、工程1〜4の合計で 60 秒を上限にし、超えたら録画済み出力に切り替える。`?offline=1` で最初から録画済みで流す |
| LLM の出力が Deploy の内容と食い違う | 工程3では候補から選ばせ、想定と一致しなければ録画済み出力に切り替える。Deploy は固定のパッチで行う |
| 本番で LIVE のつもりが RECORDED になっている | 画面を開いた時点で `ping` を呼び、ヘッダーに LIVE / RECORDED を出す。リセットしても合言葉は消さない |
| 公開した URL から第三者に LLM を使われる | 合言葉がないと LLM を呼ばない。サーバーは工程の列挙値だけを受け取り、プロンプトや法規文書を外から受け取らない |
| 開発サーバーで API キーが読めず、気づかないまま録画済みで動く | プラグインで `.env` を明示的に読む。ヘッダーの LIVE / RECORDED で確かめる |
| Vercel で関数の組み立てに失敗する | マイルストーン1で最小の関数をデプロイして確かめる。tsconfig・import の拡張子・法規文書の持ち方を上の方針どおりにする |
| デモ中の再読み込みで状態が消える・止まる | sessionStorage に保存し、途中の工程や演出はやり直してから進める |
| 会場にネットワークがない | 実行時に外部から読む素材を使わない。ネットワークを切った状態で通しを確認しておく |
| 3D の描画が重い | 形状は基本形状だけにし、影や後処理を使わない |
| 審査員から「本当に学習しているのか」と聞かれる | 工程5〜7は演出だと答えられるよう、`docs/demo-ops.md` に何が本物で何が台本かを書いておく |
| 実在の法規名を使うことへの誤解 | 法規文書と画面に「デモ用の想定」と明記する |

## 環境固有値

| 項目 | 値 | 確認元 |
|---|---|---|
| Node | v22.23.4 | このPCで `node -v`(2026-12-05) |
| npm | 10.9.9 | このPCで `npm -v` |
| Vite の Node 要件 | `^20.19.0 \|\| >=22.12.0`(満たしている) | `npm view vite@8.4.1 engines` |
| 主要パッケージの最新版 | openai 7.71.0、vite 8.4.1、react / react-dom 19.3.1、typescript 7.0.2、three 0.187.0、@react-three/fiber 9.8.2、@react-three/drei 10.7.9、zod 4.6.7、vitest 5.1.2、@vitejs/plugin-react 6.3.1、@playwright/test 1.65.2 | `npm view <pkg> version`(2026-12-05) |
| @react-three/fiber の React 要件 | `>=19 <19.4`(react 19.3.1 で満たす) | `npm view @react-three/fiber@9.8.2 peerDependencies` |
| openai の zod 要件 | `^3.25 \|\| ^4.0`(zod 4.6.7 で満たす) | `npm view openai@7.71.0 peerDependencies` |
| zod 用ヘルパーの読み込み元 | `openai/helpers/zod`(パッケージの exports に `./helpers/*` がある) | `npm view openai@7.71.0 exports` |
| OpenAI の推奨 API | Responses API(構造化出力は `text.format` に `json_schema`) | developers.openai.com の migrate-to-responses と structured-outputs の各ガイド(2026-12-05) |
| `OPENAI_MODEL` の既定値 | `gpt-6.1-terra`。構造化出力と Responses API に対応。推論の強さは none〜max から選べる | developers.openai.com/api/docs/models/gpt-6.1-terra(2026-12-05) |
| API キーの環境変数名 | `OPENAI_API_KEY`(SDK が自動で読む) | developers.openai.com/api/docs/libraries |
| 合言葉の環境変数名 | `DEMO_LIVE_TOKEN`(この計画で新しく決める名前) | — |
| `OPENAI_API_KEY`・`DEMO_LIVE_TOKEN` の設定状況 | 未設定(このリポジトリに env ファイルはまだない。Vercel プロジェクトも未作成) | — |
| Vercel で `api/*.ts` を関数にする仕組み | Vite のプロジェクトでも、直下の `api/` は Node の関数になる | vercel.com/docs/functions/runtimes/node-js |
| Git リモート | `git@github.com:c0mpiled-next-roots/company-intelligence.git` | `git remote -v` |
| Vercel CLI | 未インストール | `vercel --version` が失敗 |
