# SenpAI — 90s demo video: structure and narration / 90秒デモ動画 構成・原稿

- Target RFS: YC "Own Your Intelligence" (Jon Xu)
- App spec: [docs/spec.md](./spec.md)
- Flow: title → slides (problem, how it works) → demo → business (team, closing)
- Length: 90 s (demo 48 s)
- Recorded language: English. The Japanese version is for checking intent only
- Slides: [slides/index.html](./slides/index.html) — every act except the demo. `→` advances a beat, `L` switches language, `H` hides the HUD

> - 対象RFS: YC「Own Your Intelligence」(Jon Xu)
> - アプリ仕様: [docs/spec.md](./spec.md)
> - 全体の流れ: タイトル → 資料(課題・仕組み) → デモ → ビジネス(チーム・締め)
> - 尺: 90秒(デモ 48秒)
> - 収録する言語: 英語。日本語版は意図確認用
> - スライド: [slides/index.html](./slides/index.html) — デモ以外の幕。`→`でビート送り、`L`で言語切替、`H`でHUD非表示

## Structure and narration (English, recorded) / 構成と原稿(英語・収録用)

This is the narration that gets recorded.

> 収録するのはこの原稿。

| Time | Act | Screen | Narration |
|---|---|---|---|
| 0:00–0:04 | ⓪ Title | Headline **Own Your Intelligence**<br>Small: **Open-weight models × Company Brain**<br>SenpAI logo at the bottom | Own your intelligence. (The last 1.5 s is silence plus a sound effect) |
| 0:04–0:16 | ① Problem | Design knowledge piles up on a timeline that spans "100 years" → the word KAIZEN → a field of 200,000 dots → a downward population line to the right | At the automaker we came from: a hundred years of design knowledge, and a culture of kaizen. 200,000 people in Japan. But in 2026, the world is heading toward fewer people. |
| 0:16–0:25 | ① How it works | One of the 200,000 dots lights up (a rejection) → loop diagram (rejection → ticket → Factory → Brain/Agent update) → after one lap, the whole dot field lights up | Our answer isn't fewer people — it's 200,000, to the power of 200,000. One rejection, and the whole company learns. |
| 0:25–0:42 | ② Demo・CAD | Design screen. R5→R3 → the Brain node `FLG-2019-10` glows and a line extends to the warning banner → Reject → reason picker → #128 badge | R5 to R3. The AI stops him. The warning comes from the Company Brain — the company's own record of past failures. "This geometry cracked in 2019." Not a generic model. Its own history. But the engineer has a reason. Reject. "The regulation changed." Ticket 128. |
| 0:42–1:01 | ② Demo・Factory | Factory screen. Steps 1→9. Three-way fan-out, red QA send-back, approval click | From here, a Software Factory we built in advance takes over. It researches the regulation, diffs it against the old version, decides what in the Brain and the Agents to update, and three Agents plan in parallel. Build. QA. If it fails, send it back. Then a human approves, and it deploys. |
| 1:01–1:12 | ② Demo・Return | Design screen. A Brain node appears → Agent v1.1 → amber route → redo the change, new warning | Back in the workspace: a new node in the Brain, the regulation Agent at v1.1, a new path to the structures Agent. Try R3 again — the warning has changed. |
| 1:12–1:21 | ③ Team | Three headshots. Roles as text only (Kitagawa, Suzuki: "Design, major automaker" / Takabatake: "20 years running companies"). No logos | There are three of us. Kitagawa and Suzuki lived in that design room. Takabatake brings twenty years of running companies. |
| 1:21–1:30 | ③ Closing | Close-up of the Brain/Agents → the contents (node labels, Brain links, routes between Agents) get locked, leaving only the department islands and Agent role types → only those types are copied sideways and, inside another company's silhouette, start growing different routes in different colors → **Own Your Intelligence** again | One person's kaizen becomes the intelligence of 200,000. Confidential, and still growing. A company that owns its own intelligence. |

### Japanese version (for checking intent) / 日本語版(意図確認用)

| 時間 | 幕 | 画面 | ナレーション |
|---|---|---|---|
| 0:00–0:04 | ⓪ タイトル | 大見出し **Own Your Intelligence**<br>小さく **Open-weight models × Company Brain**<br>最下部に SenpAI ロゴ | Own your intelligence.（残り1.5秒は無音＋効果音で余韻） |
| 0:04–0:16 | ① 課題 | 「100年」の幅を持つタイムライン上に設計知見が積み上がる → KAIZEN の文字 → 20万人のドット群 → 右方向に人口減少の下向き線 | 私たちがいた自動車メーカーには、100年分の設計の知見と、KAIZENの文化があります。国内で20万人。でも2026年、世界は人が減る方向に向かっています。 |
| 0:16–0:25 | ① 仕組み | 20万のドットのうち1つが光る(却下) → ループ図(却下 → チケット → Factory → Brain/Agent更新) → 1周してドット全体が光る | 私たちの答えは、人を減らすことではなく、20万人を20万乗にすること。現場の却下が、そのまま会社の知能になる。 |
| 0:25–0:42 | ② デモ・CAD | 設計画面。R5→R3 → Brainの `FLG-2019-10` ノードが発光し、警告バナーへ線が伸びる → Reject → 理由選択 → #128バッジ | R5をR3へ。AIが止めます。根拠はCompany Brain、社内に蓄えた過去の不具合記録です。「この形状は2019年に割れている」。設計者の操作を見て、自社の失敗履歴から警告する。でも設計者には理由がある。Reject。「法規が変わった」。チケット#128。 |
| 0:42–1:01 | ② デモ・Factory | Factory画面。工程1→9。3並列のfan-out、QA差し戻しの赤、承認クリック | ここからは、事前に組んだSoftware Factoryが動きます。法規を調べ、旧版との差分を取り、Brain・Agentのどこを更新するか決め、3つのAgentが並列で計画する。実装、QA、落ちたら差し戻す。最後は人間の承認でDeploy。 |
| 1:01–1:12 | ② デモ・戻り | 設計画面。Brainノード出現 → Agent v1.1 → アンバー経路 → 再操作で新しい警告 | 戻ると、Brainにノードが増え、法規認証Agentはv1.1、構造設計Agentへの経路ができている。もう一度R3にすると、警告が変わっています。 |
| 1:12–1:21 | ③ チーム | 3人の顔写真。肩書きはテキストのみ(北河・鈴木「大手自動車メーカー 設計」／高畠「経営20年」)。ロゴは入れない | 私たちは3人。北河と鈴木は、その設計現場そのものにいました。高畠は20年の経営経験。 |
| 1:21–1:30 | ③ 締め | Brain/Agentのクローズアップ → 中身(ノードの文字、Brain の接続、Agent 間の経路)に鍵がかかり、部門の島と Agent の役割の型だけが残る → その型だけが横に複製され、別の会社のシルエットの中で別の経路・別の色に育ち始める → **Own Your Intelligence** 再掲 | 一人のKAIZENが、20万人の知能になる。中身は会社のもの。骨格は、みんなのもの。 |

### Notes on the English narration / 英語版の注意点

- 224 words in total, about 2.5 words/s. This is the upper limit for clear English narration; any denser sounds rushed
- **Act boundaries are 1 s off from the original Japanese timing.** `200,000 to the power of 200,000` reads the number twice and does not fit in 8 s, so the How-it-works act runs 0:16–0:25 and the CAD act starts at 0:25. This sentence is the core of the pitch, so the time comes from elsewhere instead of cutting it
- Read `200,000` as "two hundred thousand". Do not shorten it to "two-hundred K"
- The densest act is the Problem act (33 words / 12 s). If it runs long, drop `in Japan`
- Romanized names (Kitagawa / Suzuki / Takabatake) need to be confirmed with each person
- When the narration changes, change English and Japanese in the same commit. If only one side is updated, nobody can tell which is correct at recording time

> - 全体224ワード、約2.5ワード/秒。英語のナレーションはこれが聞き取れる上限で、これ以上詰めると早口に聞こえる
> - **幕の区切りが元の日本語の尺から1秒ずれる**。`200,000 to the power of 200,000` は数字を2回読むため8秒に収まらないので、仕組み幕を 0:16–0:25 に延ばし、CAD幕を 0:25 開始にした。この一文がピッチの要なので、ここは削らず尺を回す
> - `200,000` は "two hundred thousand" と読む。"two-hundred K" のような省略はしない
> - 最も詰まっているのは課題幕(33ワード/12秒)。巻いたら `in Japan` を落とす
> - 人名のローマ字表記 (Kitagawa / Suzuki / Takabatake) は本人確認が必要
> - ナレーションを直したら、英語版と日本語版を必ず同じコミットで直す。片方だけ更新すると収録時にどちらが正か分からなくなる

## Story / 物語の軸

Do not tell the generic story that "large companies can't put their know-how into AI". **Tell it from the floor we came from.**

- **100 years**: the design knowledge of an automaker with a hundred-year history is what fills the Brain
- **KAIZEN**: the culture where each person on the floor makes things a little better every day. In SenpAI, a designer's Reject becomes a ticket and updates the company's intelligence — KAIZEN carried into the age of AI
- **200,000 to the power of 200,000**: in 2026 the world is heading toward fewer people, but this is a transition. Instead of cutting people, one person's judgment becomes everyone's intelligence, so it compounds by multiplication, not addition
- **Open skeleton, private contents**: most of the hundred years of data stays confidential. The skeleton — department islands, Agent role types, Factory steps, schemas — can be opened. Even if other automakers use the same skeleton, the intelligence that grows inside is different for each company. The more open the skeleton, the clearer the value of owning the contents (see "Open skeleton, private intelligence" in `docs/spec.md`)

The point that "experts' know-how is confidential" moved from the opening to the closing. Both don't fit in the first 12 s, so the Problem act sticks to 100 years, KAIZEN and 200,000 people, and confidentiality comes as the conclusion. The closing states in one line what is owned and what is opened.

> 一般論の「大企業はAIに知見を載せられない」ではなく、**自分たちがいた現場を土台に語る**。
>
> - **100年**: 100年続く自動車メーカーの設計の知見が、Brain の中身
> - **KAIZEN**: 現場の一人ひとりが毎日少しずつ良くする文化。設計者の Reject がチケットになり会社の知能が更新される SenpAI の流れは、KAIZEN をAIの時代に持ち込んだもの
> - **20万人を20万乗に**: 2026年、世界は人が減る方向に向かうが、いまは過渡期。人を減らすのではなく、一人の判断が全員の知能になることで、足し算ではなく掛け算で効く
> - **骨格は公開、中身は非公開**: 100年分のデータのほとんどは社外秘のまま持つ。一方で、部門の島・Agent の役割の型・Factory の工程・スキーマといった骨格は公開できる。他の自動車メーカーが同じ骨格を使っても、中で育つ intelligence は会社ごとに別物になる。骨格を開くほど、中身を所有している価値がはっきりする(詳しくは `docs/spec.md` の「Open skeleton, private intelligence」)
>
> 「熟練者の知見は社外秘」という論点は冒頭から締めに移した。冒頭12秒に両方は入らないため、課題幕は100年・KAIZEN・20万人に絞り、社外秘は結論として置く。締めでは「中身は会社のもの。骨格は、みんなのもの。」と言い切り、何を所有し何を開くのかを1文で示す。

### Company name and logos / 社名・ロゴの扱い

**The video never uses a specific company's name or logo.** The Problem act says "the automaker we came from", and the Team act says "Design, major automaker".

- "We came from" keeps the first-hand voice without naming the company. The point is not to look like a third party presenting a case study
- No years (1926/2026) on screen either; the timeline is shown only as a span of "100 years"
- KAIZEN is a general term widely used in the industry, so it is used as is

> **動画中で特定企業の社名とロゴは一切使わない。** 課題幕は「私たちがいた自動車メーカー」、チーム幕は「大手自動車メーカー 設計」と表記する。
>
> - 「私たちがいた」という言い方にすることで、社名を出さずに当事者性だけを残せる。第三者の事例紹介に見えないようにするのがここの要点
> - 画面にも年号(1926/2026)は出さず、タイムラインは「100年」の幅としてのみ見せる
> - KAIZEN は業界で広く使われる一般語なのでそのまま使う

## Timing / 時間配分の考え方

- Japanese version: about 535 characters, about 6.3 characters/s. If it runs long, cut "私たちの答えは" from the How-it-works act
- The demo is 48 s (CAD 18 s / Factory 19 s / Return 11 s). The CAD act is the longest because it needs time to show that the warning comes from the Company Brain
- The title is cut at 0:04 and shown again in the 1:21 closing as a sandwich, so even in 90 s the pitch reads as one claim

> - 日本語版は約535字、約6.3字/秒。巻いたら仕組み幕の「私たちの答えは」を削る
> - デモは48秒(CAD 18s / Factory 19s / 戻り 11s)。CAD幕を厚めにしているのは、警告がCompany Brain由来だと見せる時間が必要なため
> - タイトルは0:04で切り上げ、1:21の締めで再掲してサンドイッチにする。90秒でも主張が1つに見える

## Screen notes / 画面側のメモ

- **Show where the warning comes from**: when the warning appears, make the `FLG-2019-10` node in the top-right Brain glow and draw a thin line from it to the warning banner. Sync it with the moment the narration says "Company Brain"
- **Attribution**: put `Source: FLG-2019-10 / Quality Agent` in small text inside the warning banner. It echoes "Consensus of the Regulatory Agent and the Structural Agent" at 1:12 and reads as the same design idea
- **The Factory's 19 s**: steps 1–4 use a real LLM and are slow, so run them at 2–4× with a "fast-forward" caption. Only the QA send-back in step 6 and the approval click in step 8 run at normal speed (this is where trust peaks)
- **Disclaimer caption**: "UN-R100 / revision is a demo assumption", small in a corner from 0:24 onward
- **Sound effects**: on three moments — the ticket at 0:40, the QA send-back around 0:55, and the new warning at 1:09
- **Team act**: only 9 s, so the headshots are stills and the narration carries it
- **Title typesetting**: the `×` in the subtitle is a multiplication sign. `Open-weight models × Company Brain` is shown, not read
- **Showing "to the power of 200,000"**: reuse the 200,000 dots from the Problem act in the How-it-works act: one lights up → the loop runs one lap → the whole field lights up. The screen should explain "multiplication, not addition" before the narration does

> - **警告の根拠を画面で見せる**: 警告が出る瞬間に右上Brainの `FLG-2019-10` ノードを発光させ、そこから警告バナーへ細い線を伸ばす。ナレーションで「Company Brain」と言う瞬間に同期させる
> - **帰属表示**: 警告バナー内に `出典: FLG-2019-10 / 品質保証Agent` を小さく入れる。1:12の「法規認証Agentと構造設計Agentの協議結果」と呼応し、同じ設計思想に見える
> - **Factoryの19秒**: 工程1〜4は実LLMで遅いので2〜4倍速＋「fast-forward」テロップ。工程6のQA差し戻しと工程8の承認クリックだけ等速(ここが信頼の山)
> - **免責テロップ**: 「UN-R100 ／ 改定内容はデモ用の想定」を0:24以降の画面隅に小さく常時表示
> - **効果音**: 0:40のチケット発行、0:55前後のQA差し戻し、1:09の新しい警告 の3箇所に当てる
> - **チーム幕**: 9秒しかないので顔写真は静止画で置き、ナレーションだけで流す
> - **タイトルの組み**: サブタイトルの `×` は乗算記号。`Open-weight models × Company Brain` は読まずに見せるだけにする
> - **20万乗の見せ方**: 課題幕で置いた20万のドットを仕組み幕でそのまま使い、1つ光る → ループを1周 → 全体が光る、という順にする。「足し算ではなく掛け算」をナレーションより先に画面で理解させる

## Open items / 未確定事項

- **Romanized names**: Kitagawa / Suzuki / Takabatake are guesses. Each person needs to confirm
- **English closing**: the Japanese closing changed to 「中身は会社のもの。骨格は、みんなのもの。」, but the English closing is still `Confidential, and still growing.` and the two don't match. Proposal: `The data stays ours. The skeleton can be everyone's.`
- **What "200,000 people" means**: parent company only, group, or domestic consolidated is undecided. Pick the source first, then align the wording (currently "200,000 people in Japan")
- **How identifiable is acceptable**: not using the company name or logo is decided. But "100 years + 200,000 people + KAIZEN" effectively identifies the company. If the company rule only bans its name and trademarks, the current script is fine. If it also bans identifiable references, the numbers themselves need to be blurred ("nearly 100 years", "over a hundred thousand")

> - **人名のローマ字表記**: Kitagawa / Suzuki / Takabatake は推定。本人確認が必要
> - **締めの英語ナレーション**: 日本語の締めは「中身は会社のもの。骨格は、みんなのもの。」に変わったが、英語の締めは `Confidential, and still growing.` のままで揃っていない。案: `The data stays ours. The skeleton can be everyone's.`
> - **「20万人」の定義**: 単体／グループ／国内連結のいずれか未確定。出典を決めてから言い方を揃える(現状は「国内で20万人」)
> - **特定可能性の許容範囲**: 社名とロゴは使わない方針で確定。ただし「100年 + 20万人 + KAIZEN」の組み合わせは実質的に特定可能。社内ルールが社名・商標の使用禁止であれば現状で問題ないが、「特定できる言及の禁止」まで含む場合は、100年・20万人の数字自体を抽象化する(「100年近く」「十数万人規模」)必要がある
