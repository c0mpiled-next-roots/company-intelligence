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
| 0:04–0:16 | ① Problem | "Toyota Motor Corporation" as text (no logo) → design knowledge piles up on a timeline that spans "100 years" → the word KAIZEN → a field of 200,000 dots → the view zooms out to "manufacturing" and a downward headcount line runs to the right | We're engineers at Toyota Motor Corporation. A hundred years of design knowledge, a culture of kaizen, 200,000 people in Japan. But across manufacturing, the people are getting fewer. |
| 0:16–0:25 | ① How it works | One of the 200,000 dots lights up (a rejection) → loop diagram (rejection → ticket → Factory → Brain/Agent update) → after one lap, the whole dot field lights up | Our answer isn't fewer people — it's 200,000, to the power of 200,000. One rejection, and the whole company learns. |
| 0:25–0:42 | ② Demo・CAD | Design screen. R5→R3 → in the Brain, the `FLG-2019-10` node, the R5→R3 change node and the link between them glow; the warning card names FLG-2019-10 and ends with "— Quality Agent" → Reject → reason picker → #128 badge | R5 to R3. The AI stops him. The warning comes from the Company Brain — the company's own record of past failures. "This geometry cracked in 2019." Not a generic model. Its own history. But the engineer has a reason. Reject. "The regulation changed." Ticket 128. |
| 0:42–1:01 | ② Demo・Factory | Factory screen. Steps 1→9. Three-way fan-out, red QA send-back, approval click | From here, a Software Factory we built in advance takes over. It researches the regulation, diffs it against the old version, decides what in the Brain and the Agents to update, and three Agents plan in parallel. Build. QA. If it fails, send it back. Then a human approves, and it deploys. |
| 1:01–1:12 | ② Demo・Return | Design screen. A Brain node appears → Agent v1.1 → amber route → redo the change, new warning | Back in the workspace: a new node in the Brain, the regulation Agent at v1.1, a new path to the structures Agent. Try R3 again — the warning has changed. |
| 1:12–1:21 | ③ Team | Three headshots with full names: **Masahiro Kitagawa**, **Takuya Suzuki**, **Yuji Takabatake**. Roles as text only (Kitagawa, Suzuki: "Design, Toyota Motor Corporation" / Takabatake: "20 years running companies"). No logos | There are three of us. Kitagawa and Suzuki work in that design room. Takabatake brings twenty years of running companies. |
| 1:21–1:30 | ③ Closing | Close-up of the Brain/Agents → the contents (node labels, Brain links, routes between Agents) get locked, leaving only the department islands and Agent role types → only those types are copied sideways and, inside another company's silhouette, start growing different routes in different colors → **Own Your Intelligence** again | One person's kaizen becomes the intelligence of 200,000. The intelligence stays ours. The skeleton, everyone's. |

### Japanese version (for checking intent) / 日本語版(意図確認用)

| 時間 | 幕 | 画面 | ナレーション |
|---|---|---|---|
| 0:00–0:04 | ⓪ タイトル | 大見出し **Own Your Intelligence**<br>小さく **Open-weight models × Company Brain**<br>最下部に SenpAI ロゴ | Own your intelligence.（残り1.5秒は無音＋効果音で余韻） |
| 0:04–0:16 | ① 課題 | 「Toyota Motor Corporation」の文字(ロゴなし) → 「100年」の幅を持つタイムライン上に設計知見が積み上がる → KAIZEN の文字 → 20万人のドット群 → 画面が「製造業」へ引いて、右方向に人の減少の下向き線 | 私たちはトヨタ自動車のエンジニアです。100年分の設計の知見、KAIZENの文化、国内で20万人。でも製造業全体で、人は減っていきます。 |
| 0:16–0:25 | ① 仕組み | 20万のドットのうち1つが光る(却下) → ループ図(却下 → チケット → Factory → Brain/Agent更新) → 1周してドット全体が光る | 私たちの答えは、人を減らすことではなく、20万人を20万乗にすること。現場の却下が、そのまま会社の知能になる。 |
| 0:25–0:42 | ② デモ・CAD | 設計画面。R5→R3 → Brain の `FLG-2019-10` ノード、R5→R3 の変更ノード、その間の線が光る。警告カードは FLG-2019-10 に触れ、末尾に「— 品質保証Agent」 → Reject → 理由選択 → #128バッジ | R5をR3へ。AIが止めます。根拠はCompany Brain、社内に蓄えた過去の不具合記録です。「この形状は2019年に割れている」。設計者の操作を見て、自社の失敗履歴から警告する。でも設計者には理由がある。Reject。「法規が変わった」。チケット#128。 |
| 0:42–1:01 | ② デモ・Factory | Factory画面。工程1→9。3並列のfan-out、QA差し戻しの赤、承認クリック | ここからは、事前に組んだSoftware Factoryが動きます。法規を調べ、旧版との差分を取り、Brain・Agentのどこを更新するか決め、3つのAgentが並列で計画する。実装、QA、落ちたら差し戻す。最後は人間の承認でDeploy。 |
| 1:01–1:12 | ② デモ・戻り | 設計画面。Brainノード出現 → Agent v1.1 → アンバー経路 → 再操作で新しい警告 | 戻ると、Brainにノードが増え、法規認証Agentはv1.1、構造設計Agentへの経路ができている。もう一度R3にすると、警告が変わっています。 |
| 1:12–1:21 | ③ チーム | 3人の顔写真とフルネーム(**Masahiro Kitagawa** / **Takuya Suzuki** / **Yuji Takabatake**)。肩書きはテキストのみ(北河・鈴木「トヨタ自動車 設計」／高畠「経営20年」)。ロゴは入れない | 私たちは3人。北河と鈴木は、いまもその設計現場にいます。高畠は20年の経営経験。 |
| 1:21–1:30 | ③ 締め | Brain/Agentのクローズアップ → 中身(ノードの文字、Brain の接続、Agent 間の経路)に鍵がかかり、部門の島と Agent の役割の型だけが残る → その型だけが横に複製され、別の会社のシルエットの中で別の経路・別の色に育ち始める → **Own Your Intelligence** 再掲 | 一人のKAIZENが、20万人の知能になる。中身は会社のもの。骨格は、みんなのもの。 |

### Notes on the English narration / 英語版の注意点

- 224 words in total (numbers counted as spoken), about 2.5 words/s. This is the upper limit for clear English narration; any denser sounds rushed
- **Act boundaries are 1 s off from the original Japanese timing.** `200,000 to the power of 200,000` reads the number twice and does not fit in 8 s, so the How-it-works act runs 0:16–0:25 and the CAD act starts at 0:25. This sentence is the core of the pitch, so the time comes from elsewhere instead of cutting it
- Read `200,000` as "two hundred thousand". Do not shorten it to "two-hundred K"
- The closing ends on `The skeleton, everyone's.` and the on-screen **Own Your Intelligence** says the rest. "A company that owns its own intelligence" was dropped: it did not fit in 9 s and the Japanese has no such line. "Intelligence" in `The intelligence stays ours` is the RFS's own word; leave a short pause after it
- The densest act is the Problem act (30 words / 12 s). If it runs long, drop `in Japan`
- Names: the screen shows full names, given name first (Masahiro Kitagawa / Takuya Suzuki / Yuji Takabatake), so judges can look them up. The narration uses family names only
- When the narration changes, change English and Japanese in the same commit. If only one side is updated, nobody can tell which is correct at recording time

> - 全体224ワード(数字は読み上げる語数で数える)、約2.5ワード/秒。英語のナレーションはこれが聞き取れる上限で、これ以上詰めると早口に聞こえる
> - **幕の区切りが元の日本語の尺から1秒ずれる**。`200,000 to the power of 200,000` は数字を2回読むため8秒に収まらないので、仕組み幕を 0:16–0:25 に延ばし、CAD幕を 0:25 開始にした。この一文がピッチの要なので、ここは削らず尺を回す
> - `200,000` は "two hundred thousand" と読む。"two-hundred K" のような省略はしない
> - 締めは `The skeleton, everyone's.` で終え、残りは画面の **Own Your Intelligence** に任せる。"A company that owns its own intelligence" は9秒に入らず日本語にもない文なので削った。`The intelligence stays ours` の intelligence は RFS の言葉。言ったあとに短い間を置く
> - 最も詰まっているのは課題幕(30ワード/12秒)。巻いたら `in Japan` を落とす
> - 人名: 画面は名・姓の順のフルネーム(Masahiro Kitagawa / Takuya Suzuki / Yuji Takabatake)にし、審査員が後で調べられるようにする。ナレーションは名字だけ
> - ナレーションを直したら、英語版と日本語版を必ず同じコミットで直す。片方だけ更新すると収録時にどちらが正か分からなくなる

## Story / 物語の軸

Do not tell the generic story that "large companies can't put their know-how into AI". **Tell it from the floor we work on.**

- **100 years**: the design knowledge of Toyota, an automaker with a hundred-year history, is the kind of thing that fills the Brain
- **KAIZEN**: the culture where each person on the floor makes things a little better every day. In SenpAI, a designer's Reject becomes a ticket and updates the company's intelligence — KAIZEN carried into the age of AI
- **200,000 to the power of 200,000**: manufacturing is heading toward fewer people, but this is a transition. Instead of cutting people, one person's judgment becomes everyone's intelligence, so it compounds by multiplication, not addition
- **Open skeleton, private contents**: most of the hundred years of data stays confidential. The skeleton — department islands, Agent role types, Factory steps, schemas — can be opened. Even if other automakers use the same skeleton, the intelligence that grows inside is different for each company. The more open the skeleton, the clearer the value of owning the contents (see "Open skeleton, private intelligence" in `docs/spec.md`)

The point that "experts' know-how is confidential" moved from the opening to the closing. Both don't fit in the first 12 s, so the Problem act sticks to 100 years, KAIZEN and 200,000 people, and confidentiality comes as the conclusion. The closing states in one line what is owned and what is opened.

> 一般論の「大企業はAIに知見を載せられない」ではなく、**自分たちがいる現場を土台に語る**。
>
> - **100年**: 100年続くトヨタの設計の知見のようなものが、Brain の中身
> - **KAIZEN**: 現場の一人ひとりが毎日少しずつ良くする文化。設計者の Reject がチケットになり会社の知能が更新される SenpAI の流れは、KAIZEN をAIの時代に持ち込んだもの
> - **20万人を20万乗に**: 製造業は人が減る方向に向かうが、いまは過渡期。人を減らすのではなく、一人の判断が全員の知能になることで、足し算ではなく掛け算で効く
> - **骨格は公開、中身は非公開**: 100年分のデータのほとんどは社外秘のまま持つ。一方で、部門の島・Agent の役割の型・Factory の工程・スキーマといった骨格は公開できる。他の自動車メーカーが同じ骨格を使っても、中で育つ intelligence は会社ごとに別物になる。骨格を開くほど、中身を所有している価値がはっきりする(詳しくは `docs/spec.md` の「Open skeleton, private intelligence」)
>
> 「熟練者の知見は社外秘」という論点は冒頭から締めに移した。冒頭12秒に両方は入らないため、課題幕は100年・KAIZEN・20万人に絞り、社外秘は結論として置く。締めでは「中身は会社のもの。骨格は、みんなのもの。」と言い切り、何を所有し何を開くのかを1文で示す。

### Company name and logos / 社名・ロゴの扱い

**Name Toyota Motor Corporation where we introduce ourselves, then widen to manufacturing in general.** The name appears in the first line of the Problem act and in the Team act roles, as text only. Logos are never used.

- Toyota-specific: the name, 100 years, KAIZEN, and 200,000 people (public figures). These say where we stand
- Manufacturing in general: from "But across manufacturing" on, the problem, the mechanism and the demo are told as a story for any manufacturer. The closing copies the skeleton into another company's silhouette, which carries the same idea
- Because the company is named, show a small caption from 0:04 to the end: `Independent project. Not affiliated with Toyota. Demo data is fictional.` Without it, "This geometry cracked in 2019" could read as a real Toyota defect
- No years (1926/2026) on screen; the timeline is shown only as a span of "100 years"
- KAIZEN is a general term widely used in the industry, so it is used as is

> **自己紹介の場面ではトヨタ自動車の名前を出し、そこから先は製造業一般の話に広げる。** 社名は課題幕の1文目とチーム幕の肩書きに、文字だけで出す。ロゴは使わない。
>
> - トヨタの話: 社名、100年、KAIZEN、20万人(公開情報)。自分たちの立ち位置を示す
> - 製造業一般の話: 「But across manufacturing」以降の課題・仕組み・デモは、どの製造業にも当てはまる話として語る。締めで骨格を別の会社のシルエットに複製するのも同じ考え
> - 社名を出すので、0:04から最後まで `Independent project. Not affiliated with Toyota. Demo data is fictional.` を小さく表示する。これがないと「2019年に割れている」がトヨタの実際の不具合に見えかねない
> - 画面に年号(1926/2026)は出さず、タイムラインは「100年」の幅としてのみ見せる
> - KAIZEN は業界で広く使われる一般語なのでそのまま使う

## Timing / 時間配分の考え方

- Japanese version: about 560 characters, about 6.2 characters/s. If it runs long, cut "私たちの答えは" from the How-it-works act
- The demo is 48 s (CAD 18 s / Factory 19 s / Return 11 s). The CAD act is the longest because it needs time to show that the warning comes from the Company Brain
- The title is cut at 0:04 and shown again in the 1:21 closing as a sandwich, so even in 90 s the pitch reads as one claim

> - 日本語版は約560字、約6.2字/秒。巻いたら仕組み幕の「私たちの答えは」を削る
> - デモは48秒(CAD 18s / Factory 19s / 戻り 11s)。CAD幕を厚めにしているのは、警告がCompany Brain由来だと見せる時間が必要なため
> - タイトルは0:04で切り上げ、1:21の締めで再掲してサンドイッチにする。90秒でも主張が1つに見える

## Screen notes / 画面側のメモ

- **Show where the warning comes from (as the app does it)**: when the warning appears, the app lights up the `FLG-2019-10` node, the R5→R3 change node and the link between them in the top-right Brain. There is no line from the Brain to the warning card; the video does not add one. Time the cut so the glowing nodes are in frame when the narration says "Company Brain"
- **Attribution**: the warning card names FLG-2019-10 in its message and ends with "— Quality Agent". After the deploy, the new warning ends with "— Consensus of the Regulatory Agent and the Structural Agent" and the Brain lights up the UN-R100 revision node instead, so both warnings show their source the same way
- **Factory step 1**: the narration keeps "It researches the regulation", matching the step name "Regulation research" on screen. In the app this step reads the attached revision notice; it does not search the web
- **The Factory's 19 s**: steps 1–4 use a real LLM and are slow, so run them at 2–4× with a "fast-forward" caption. Only the QA send-back in step 6 and the approval click in step 8 run at normal speed (this is where trust peaks)
- **Disclaimer captions**: `Independent project. Not affiliated with Toyota. Demo data is fictional.` small in a corner from 0:04 to the end, and "UN-R100 / revision is a demo assumption" added under it from 0:25 onward
- **Sound effects**: on three moments — the ticket at 0:40, the QA send-back around 0:55, and the new warning at 1:09
- **Team act**: only 9 s, so the headshots are stills and the narration carries it
- **Title typesetting**: the `×` in the subtitle is a multiplication sign. `Open-weight models × Company Brain` is shown, not read
- **Showing "to the power of 200,000"**: reuse the 200,000 dots from the Problem act in the How-it-works act: one lights up → the loop runs one lap → the whole field lights up. The screen should explain "multiplication, not addition" before the narration does

> - **警告の根拠を画面で見せる(アプリの動きのまま)**: 警告が出ると、アプリは右上 Brain の `FLG-2019-10` ノード、R5→R3 の変更ノード、その間の線を光らせる。Brain から警告カードへの線はなく、動画でも足さない。ナレーションで「Company Brain」と言う瞬間に、光ったノードが画面に入るよう切る
> - **帰属表示**: 警告カードは本文で FLG-2019-10 に触れ、末尾に「— 品質保証Agent」と出る。Deploy 後の新しい警告は末尾が「— 法規認証Agentと構造設計Agentの協議結果」になり、Brain では UN-R100 改定のノードが光る。2つの警告が同じ形で出所を示す
> - **Factory の工程1**: ナレーションは "It researches the regulation" のまま。画面の工程名「Regulation research」と揃う。アプリのこの工程は添付の改定通知を読むもので、Web を検索するわけではない
> - **Factoryの19秒**: 工程1〜4は実LLMで遅いので2〜4倍速＋「fast-forward」テロップ。工程6のQA差し戻しと工程8の承認クリックだけ等速(ここが信頼の山)
> - **免責テロップ**: `Independent project. Not affiliated with Toyota. Demo data is fictional.` を0:04から最後まで画面隅に小さく表示し、0:25以降はその下に「UN-R100 ／ 改定内容はデモ用の想定」を足す
> - **効果音**: 0:40のチケット発行、0:55前後のQA差し戻し、1:09の新しい警告 の3箇所に当てる
> - **チーム幕**: 9秒しかないので顔写真は静止画で置き、ナレーションだけで流す
> - **タイトルの組み**: サブタイトルの `×` は乗算記号。`Open-weight models × Company Brain` は読まずに見せるだけにする
> - **20万乗の見せ方**: 課題幕で置いた20万のドットを仕組み幕でそのまま使い、1つ光る → ループを1周 → 全体が光る、という順にする。「足し算ではなく掛け算」をナレーションより先に画面で理解させる

## Open items / 未確定事項

- **Source for "200,000 people in Japan"**: the figure is public, and the wording stays "in Japan". Add the source (which report, which scope) before the video is submitted

> - **「国内で20万人」の出典**: 公開情報の数字で、言い方は「国内で」のまま。提出までに出典(どの資料の、どの範囲の数字か)を書き足す
