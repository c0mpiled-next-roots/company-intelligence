# SenpAI — 90s demo video: structure and narration / 90秒デモ動画 構成・原稿

- Target RFS: YC "Own Your Intelligence" (Jon Xu)
- App spec: [docs/spec.md](./spec.md)
- Flow: slides (problem: confidential → unused → bridge) → demo → business (team, closing). The opening (0:00–0:25) follows `slides/senpai-90s-simple.pptx`; there is no title card at the start, and the title appears once, in the closing
- Length: 90 s (demo 47 s)
- Recorded language: English. The Japanese version is for checking intent only
- Slides: [slides/index.html](./slides/index.html) — every act except the demo. `→` advances a beat, `L` switches language, `H` hides the HUD
- For editing: [slides/senpai-90s.pptx](./slides/senpai-90s.pptx) — the same five slides in a form PowerPoint or Canva can edit. Each page's notes hold the time, the English and Japanese narration, and editing notes. The How-it-works act (0:16–0:25) is the exception: the signal running around the loop and the dots lighting up at once can't be reproduced in PowerPoint, so that act is a screen capture of the HTML version

> - 対象RFS: YC「Own Your Intelligence」(Jon Xu)
> - アプリ仕様: [docs/spec.md](./spec.md)
> - 全体の流れ: 資料(課題: 社外秘 → 使われていない → 橋渡し) → デモ → ビジネス(チーム・締め)。冒頭(0:00–0:25)は `slides/senpai-90s-simple.pptx` の構成。最初のタイトルカードはなく、タイトルは締めで1回だけ出す
> - 尺: 90秒(デモ 47秒)
> - 収録する言語: 英語。日本語版は意図確認用
> - スライド: [slides/index.html](./slides/index.html) — デモ以外の幕。`→`でビート送り、`L`で言語切替、`H`でHUD非表示
> - 編集用: [slides/senpai-90s.pptx](./slides/senpai-90s.pptx) — 同じ5枚をPowerPoint/Canvaで差し替え可能な形に。各ページのノートに時間・英日ナレーション・編集メモ。ただし仕組み幕(0:16–0:25)だけは、ループを回る信号とドットの一斉点灯がPowerPointで再現できないため、HTML版を画面収録して差し込む

## Structure and narration (English, recorded) / 構成と原稿(英語・収録用)

This is the narration that gets recorded.

> 収録するのはこの原稿。

| Time | Act | Screen | Narration |
|---|---|---|---|
| 0:00–0:07 | ① Problem: confidential | Headline "Our most valuable knowledge is confidential. AI can't see it." A dashed "confidential" box, still empty. `Generic AI` on the left; its line fades out before the box | We're Toyota engineers. Our most valuable knowledge is confidential — so we can't give it to AI. |
| 0:07–0:20 | ① Problem: unused | Headline "A mountain of it — and almost none of it is used". Inside the same box: 100 years of design and failure records as rising bars, and 200,000 people as dots, only a few of them lit (knowledge actually used) | And there's a mountain of it: a hundred years of design and failure records, and the experience of 200,000 people. Most of it sits unused — in old files and in people's heads. |
| 0:20–0:25 | ① Bridge | Headline "So we brought an open-weight model inside the wall". An "Open-weight model — runs inside the company" chip appears in the middle of the same box. Cut to the app at 0:25 | So we brought an open-weight model inside the wall. |
| 0:25–0:42 | ② Demo・CAD | Design screen. R5→R3 → in the Brain, the `FLG-2019-10` node, the R5→R3 change node and the link between them glow; the warning card names FLG-2019-10 and ends with "— Quality Agent" → Reject → reason picker → #128 badge | R5 to R3. The AI stops him. The warning comes from the Company Brain — our own record of past failures. "This geometry cracked in 2019." But he has a reason. Reject. "The regulation changed." Ticket 128. |
| 0:42–1:01 | ② Demo・Factory | Factory screen. Steps 1→9. Three-way fan-out, red QA send-back, approval click | Now a Software Factory we built takes over. It researches the regulation, diffs it against the old version, decides what to update, and three Agents plan in parallel. Build. QA. If it fails, send it back. Then a human approves, and it deploys. |
| 1:01–1:12 | ② Demo・Return | Design screen. A Brain node appears → Agent v1.1 → amber route → redo the change, new warning | Back in the workspace: a new Brain node, the regulation Agent at v1.1, a new route. Try R3 again — the warning has changed. |
| 1:12–1:20 | ③ Team | Three headshots with full names: **Masahiro Kitagawa**, **Takuya Suzuki**, **Yuji Takabatake**. Roles as text only (Kitagawa, Suzuki: "Design, major automaker" / Takabatake: "Software engineer, 20 years"). No logos | We're three. Kitagawa and Suzuki work in that design room. Takabatake brings twenty years as a software engineer. |
| 1:20–1:30 | ③ Closing | The dashed box appears once more, and the Brain/Agents inside it grow → **Own Your Intelligence** again | One rejection becomes the intelligence of 200,000 — 200,000, to the power of 200,000. And none of it ever leaves. |

### Japanese version (for checking intent) / 日本語版(意図確認用)

| 時間 | 幕 | 画面 | ナレーション |
|---|---|---|---|
| 0:00–0:07 | ① 課題: 社外秘 | 見出し「一番価値のある知見ほど社外秘。AIには見えない。」。破線の「社外秘」の箱(中はまだ空)。左の `Generic AI` から伸びる線は、箱の手前で消える | 私たちはトヨタのエンジニアです。社内限の情報は、AIに読ませられません。 |
| 0:07–0:20 | ① 課題: 使われていない | 見出し「山ほどあるのに、ほとんど使われていない」。同じ箱の中に、100年分の設計と不具合の記録(伸びる棒)と、20万人(ドット。点いているのはわずか=実際に使われている知見) | でも中には山ほどある。100年分の設計と不具合の記録、20万人の経験。そのほとんどが、使われないまま眠っています。 |
| 0:20–0:25 | ① 橋渡し | 見出し「だから、open-weightのモデルを壁の内側に置いた」。同じ箱の中央に「Open-weightモデル — 社内で動く」が入る。0:25 でアプリにカット | だから、open-weightのモデルを社内に置きました。 |
| 0:25–0:42 | ② デモ・CAD | 設計画面。R5→R3 → Brain の `FLG-2019-10` ノード、R5→R3 の変更ノード、その間の線が光る。警告カードは FLG-2019-10 に触れ、末尾に「— 品質保証Agent」 → Reject → 理由選択 → #128バッジ | R5をR3へ。AIが止めます。根拠はCompany Brain、自社の過去の不具合記録です。「この形状は2019年に割れている」。でも設計者には理由がある。Reject。「法規が変わった」。チケット#128。 |
| 0:42–1:01 | ② デモ・Factory | Factory画面。工程1→9。3並列のfan-out、QA差し戻しの赤、承認クリック | ここからは、私たちが組んだSoftware Factoryが動きます。法規を調べ、旧版との差分を取り、何を更新するか決め、3つのAgentが並列で計画する。実装、QA、落ちたら差し戻す。最後は人間の承認でDeploy。 |
| 1:01–1:12 | ② デモ・戻り | 設計画面。Brainノード出現 → Agent v1.1 → アンバー経路 → 再操作で新しい警告 | 戻ると、Brainのノードが増え、法規認証Agentはv1.1、新しい経路ができている。もう一度R3にすると、警告が変わっています。 |
| 1:12–1:20 | ③ チーム | 3人の顔写真とフルネーム(**Masahiro Kitagawa** / **Takuya Suzuki** / **Yuji Takabatake**)。肩書きはテキストのみ(北河・鈴木「大手自動車メーカー 設計」／髙畠「ソフトウェアエンジニア 20年」)。ロゴは入れない | 私たちは3人。北河と鈴木は、いまもその設計現場にいます。髙畠はソフトウェアエンジニア歴20年。 |
| 1:20–1:30 | ③ 締め | 破線の箱がもう一度出て、中のBrain/Agentが育つ → **Own Your Intelligence** 再掲 | 一人の却下が、20万人の知能になる。20万人を、20万乗に。しかも、何ひとつ外には出ない。自分の知能を持つ会社へ。 |

### Notes on the English narration / 英語版の注意点

- About 2.5 words/s is the upper limit for clear English narration; any denser sounds rushed
- **The Japanese and English versions share the same act boundaries.** `200,000 to the power of 200,000` used to overflow the How-it-works act; it now sits in the Closing act, so the acts line up
- Read `200,000` as "two hundred thousand". Do not shorten it to "two-hundred K"
- The claim is `the one thing we can't let out` in the Problem act. Give it a pause, even if other lines have to be tightened
- Read slowly (about 130 words/min), every act fits. The cuts made for a slow read: `of design` (Problem), `One engineer rejects a suggestion` (How it works), `Not a generic model. Its own history.` (CAD), `in advance` and `in the Brain and the Agents` (Factory), the route's target (Return), and `There are three of us.` → `We're three.` (Team)
- Names: the screen shows full names, given name first (Masahiro Kitagawa / Takuya Suzuki / Yuji Takabatake), so judges can look them up. The narration uses family names only
- When the narration changes, change English and Japanese in the same commit. If only one side is updated, nobody can tell which is correct at recording time

> - 英語のナレーションは約2.5ワード/秒が聞き取れる上限で、これ以上詰めると早口に聞こえる
> - **日本語版と英語版で幕の区切りは同じ**。以前は `200,000 to the power of 200,000` が仕組み幕に収まらなかったが、この一文を締め幕に移したのでずれは解消した
> - `200,000` は "two hundred thousand" と読む。"two-hundred K" のような省略はしない
> - 課題幕の `the one thing we can't let out` が主張。ここだけは間を取って、他を巻いてでも立てる
> - ゆっくり(約130ワード/分)読んでも、すべての幕が尺に収まる。ゆっくり読むために削ったもの: `of design`(課題)、`One engineer rejects a suggestion`(仕組み)、`Not a generic model. Its own history.`(CAD)、`in advance` と `in the Brain and the Agents`(Factory)、経路の行き先(戻り)、`There are three of us.` → `We're three.`(チーム)
> - 人名: 画面は名・姓の順のフルネーム(Masahiro Kitagawa / Takuya Suzuki / Yuji Takabatake)にし、審査員が後で調べられるようにする。ナレーションは名字だけ
> - ナレーションを直したら、英語版と日本語版を必ず同じコミットで直す。片方だけ更新すると収録時にどちらが正か分からなくなる

## Story / 物語の軸

One claim: **a company's most valuable knowledge is exactly what it can't let out, so the AI never gets it.** Everything else supports this.

- **Confidential (the claim)**: value and secrecy go together. Because the knowledge is valuable it can't leave, and because it can't leave the AI never touches it. This contradiction is why AI doesn't really work inside large companies
- **We're Toyota engineers (who is talking)**: the narration names the company we work at, so the claim comes from people on that floor, not from a case study about someone else. The slides don't name it: on screen, the pain belongs to manufacturing as a whole
- **100 years / KAIZEN / 200,000 people (the evidence)**: they only show, in three words, what that knowledge is. They are not the main story. A hundred years of design knowledge, a culture of daily improvement, the experience of 200,000 people — all inside the box
- **Open-weight models inside the company (the answer)**: instead of taking the knowledge out, bring the model in. The box stays closed and the intelligence grows inside it
- **200,000 to the power of 200,000 (the closing)**: one person's judgment becomes everyone's intelligence. Multiplication, not addition

> 主張は1つ。**会社で一番価値のある知見ほど外に出せない。だからAIに載らない。** 残りはすべてこの補強。
>
> - **社外秘(主張)**: 価値と秘匿性は比例する。価値があるから外に出せず、外に出せないからAIが触れない。この矛盾が大企業でAIが本気で効かない理由
> - **トヨタのエンジニア(語り手)**: ナレーションで自分たちの会社の名前を出すことで、第三者の事例紹介ではなく、その現場にいる人の主張になる。スライドには社名を書かず、画面の上では製造業全体が抱えるペインとして見せる
> - **100年 / KAIZEN / 20万人(裏付け)**: 「その知見とは具体的に何か」を3つで示すだけの役割。語りの主役にはしない。100年分の設計知見、毎日少しずつ良くする文化、20万人分の経験 — いずれも箱の中にある
> - **open-weightを社内に置く(答え)**: 知見を外に出すのではなく、モデルを中に入れる。箱は閉じたまま、中で知能が育つ
> - **20万人を20万乗に(締め)**: 一人の判断が全員の知能になる。足し算ではなく掛け算

### The dashed box as a running symbol / 破線の箱を通し記号にする

The Problem, How-it-works and Closing acts all show **the same dashed "confidential" box**.

1. Problem act: the box is a wall. AI arrows from outside reach it and vanish
2. How-it-works act: the loop runs **inside** the same box. The box stays closed
3. Closing act: the Brain/Agents inside the box have grown

The same shape flips from "wall" to "vessel", and that flip is the structure of the pitch. There is no time to argue the logic in 90 s, so reusing the shape carries it.

The population-decline point was dropped. Next to the confidentiality point it makes two claims, and neither stands in 13 s.

> 課題幕・仕組み幕・締め幕で**同じ破線の「社外秘」の箱**を出す。
>
> 1. 課題幕: 箱は壁。外からAIの矢印が当たって消える
> 2. 仕組み幕: 同じ箱の**中**でループが回る。箱は閉じたまま
> 3. 締め幕: 箱の中のBrain/Agentが育っている
>
> 同じ図形の意味が「壁 → 器」に反転するのが、このピッチの構造そのもの。90秒で論理を言い切る余裕はないので、図形の再利用で担保する。
>
> 人口減少の論点は落とした。社外秘の話と並べると主張が2つになり、13秒ではどちらも立たない。

### Company name and logos / 社名・ロゴの扱い

**Say Toyota in the narration only.** "We're Toyota engineers." opens the Problem act, so it is spoken and shown in the captions. The slides themselves don't write the company name: the headline and the caption under the box frame the problem as one every manufacturer has, and the Team roles say "major automaker". Logos are never used.

- Because the narration names the company, show a small caption from 0:03 to the end (on the slides and over the app scenes): `Independent project. Not affiliated with Toyota. Demo data is fictional.` Without it, "This geometry cracked in 2019" could read as a real Toyota defect
- No years (1926/2026) on screen; the timeline is shown only as a span of "100 years"
- KAIZEN is a general term widely used in the industry, so it is used as is

> **トヨタの名前はナレーションでだけ出す。** 課題幕の1文目「We're Toyota engineers.」で名乗るので、声と字幕には社名が出る。スライド自体には社名を書かない。見出しと箱の下のキャプションで、どの製造業にもある課題として見せ、チーム幕の肩書きは「大手自動車メーカー」とする。ロゴは使わない。
>
> - ナレーションで社名を出すので、0:03から最後まで(スライドにもアプリの場面にも) `Independent project. Not affiliated with Toyota. Demo data is fictional.` を小さく表示する。これがないと「2019年に割れている」がトヨタの実際の不具合に見えかねない
> - 画面に年号(1926/2026)は出さず、タイムラインは「100年」の幅としてのみ見せる
> - KAIZEN は業界で広く使われる一般語なのでそのまま使う

## Timing / 時間配分の考え方

- Japanese version: about 6.3 characters/s. If it runs long, cut "自分の知能を持つ会社へ" from the Closing act
- The demo is 47 s (CAD 17 s / Factory 19 s / Return 11 s)
- **The Problem act is 13 s.** It carries the claim, so the title and the Team act each gave up 1 s. The title is three words and the Team act is three names, so neither feels thin
- **The Closing act is 10 s**, because `200,000 to the power of 200,000` moved here from the How-it-works act
- The title is cut at 0:03 and shown again in the 1:20 closing as a sandwich, so even in 90 s the pitch reads as one claim

> - 日本語版は約6.3字/秒。巻いたら締め幕の「自分の知能を持つ会社へ」を削る
> - デモは47秒(CAD 17s / Factory 19s / 戻り 11s)
> - **課題幕は13秒**。主張を置く幕なので、タイトルを1秒・チーム幕を1秒削ってここに回している。タイトルは3語しかなく、チーム幕は名前3つなので、どちらも削っても痩せない
> - **締め幕は10秒**。`200,000 to the power of 200,000` を仕組み幕から移したため
> - タイトルは0:03で切り上げ、1:20の締めで再掲してサンドイッチにする。90秒でも主張が1つに見える

## Screen notes / 画面側のメモ

- **Show where the warning comes from (as the app does it)**: when the warning appears, the app lights up the `FLG-2019-10` node, the R5→R3 change node and the link between them in the top-right Brain. There is no line from the Brain to the warning card; the video does not add one. Time the cut so the glowing nodes are in frame when the narration says "Company Brain"
- **Attribution**: the warning card names FLG-2019-10 in its message and ends with "— Quality Agent". After the deploy, the new warning ends with "— Consensus of the Regulatory Agent and the Structural Agent" and the Brain lights up the UN-R100 revision node instead, so both warnings show their source the same way
- **Factory step 1**: the narration keeps "It researches the regulation", matching the step name "Regulation research" on screen. In the app this step reads the attached revision notice; it does not search the web
- **The Factory's 19 s**: steps 1–4 use a real LLM and are slow, so run them at 2–4× with a "fast-forward" caption. Only the QA send-back in step 6 and the approval click in step 8 run at normal speed (this is where trust peaks)
- **Disclaimer captions**: `Independent project. Not affiliated with Toyota. Demo data is fictional.` small in a corner from 0:03 to the end, and "UN-R100 / revision is a demo assumption" added under it from 0:25 onward
- **Sound effects**: on three moments — the ticket at 0:40, the QA send-back around 0:55, and the new warning at 1:09
- **Team act**: only 8 s, so the headshots are stills and the narration carries it
- **Title typesetting**: the `×` in the subtitle is a multiplication sign. `Open-weight models × Company Brain` is shown, not read
- **The AI that can't get in**: the arrows that hit the box from outside in the Problem act **vanish at the edge** instead of bouncing off. A bounce makes the AI look like an attacker; vanishing says "it can't reach"
- **Showing "to the power of 200,000"**: reuse the 200,000 dots from the Problem act in the How-it-works act: one lights up → the loop runs one lap → the whole field lights up. The screen should explain "multiplication, not addition" before the narration does

> - **警告の根拠を画面で見せる(アプリの動きのまま)**: 警告が出ると、アプリは右上 Brain の `FLG-2019-10` ノード、R5→R3 の変更ノード、その間の線を光らせる。Brain から警告カードへの線はなく、動画でも足さない。ナレーションで「Company Brain」と言う瞬間に、光ったノードが画面に入るよう切る
> - **帰属表示**: 警告カードは本文で FLG-2019-10 に触れ、末尾に「— 品質保証Agent」と出る。Deploy 後の新しい警告は末尾が「— 法規認証Agentと構造設計Agentの協議結果」になり、Brain では UN-R100 改定のノードが光る。2つの警告が同じ形で出所を示す
> - **Factory の工程1**: ナレーションは "It researches the regulation" のまま。画面の工程名「Regulation research」と揃う。アプリのこの工程は添付の改定通知を読むもので、Web を検索するわけではない
> - **Factoryの19秒**: 工程1〜4は実LLMで遅いので2〜4倍速＋「fast-forward」テロップ。工程6のQA差し戻しと工程8の承認クリックだけ等速(ここが信頼の山)
> - **免責テロップ**: `Independent project. Not affiliated with Toyota. Demo data is fictional.` を0:03から最後まで画面隅に小さく表示し、0:25以降はその下に「UN-R100 ／ 改定内容はデモ用の想定」を足す
> - **効果音**: 0:40のチケット発行、0:55前後のQA差し戻し、1:09の新しい警告 の3箇所に当てる
> - **チーム幕**: 8秒しかないので顔写真は静止画で置き、ナレーションだけで流す
> - **タイトルの組み**: サブタイトルの `×` は乗算記号。`Open-weight models × Company Brain` は読まずに見せるだけにする
> - **入れないAI**: 課題幕で箱の外から当たる矢印は、跳ね返るのではなく**境界で消す**。跳ね返りはAIが攻撃側に見える。消えるだけなら「届かない」が伝わる
> - **20万乗の見せ方**: 課題幕で置いた20万のドットを仕組み幕でそのまま使い、1つ光る → ループを1周 → 全体が光る、という順にする。「足し算ではなく掛け算」をナレーションより先に画面で理解させる

## Open items / 未確定事項

- **The new opening runs fast for a slow read**: 0:00–0:25 is 59 spoken words (about 141 words/min). At 130 words/min it runs about 2 s over, mostly in the unused act. If it runs long, drop `— in old files and in people's heads`
- **Source for "200,000 people"**: the figure is public. Add the source (which report, which scope) before the video is submitted

> - **新しい冒頭はゆっくり読むと速い**: 0:00–0:25 は読み上げで59語(約141語/分)。130語/分だと約2秒あふれる(主に「使われていない」の幕)。あふれたら `— in old files and in people's heads` を落とす
> - **「20万人」の出典**: 公開情報の数字。提出までに出典(どの資料の、どの範囲の数字か)を書き足す
