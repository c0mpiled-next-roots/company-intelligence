# SenpAI — 90秒デモ動画 構成・原稿

対象RFS: YC「Own Your Intelligence」(Jon Xu)
アプリ仕様: [docs/spec.md](./spec.md)

全体の流れ: タイトル → 資料(課題・仕組み) → デモ → ビジネス(チーム・締め)
尺: 90秒(デモ 48秒)
収録する言語: 英語([English narration](#english-narration))。日本語版は意図確認用
スライド: [slides/index.html](./slides/index.html) — デモ以外の幕。`→`でビート送り、`L`で言語切替、`H`でHUD非表示
編集用: [slides/senpai-90s.pptx](./slides/senpai-90s.pptx) — 同じ5枚をPowerPoint/Canvaで差し替え可能な形に。各ページのノートに時間・英日ナレーション・編集メモ。ただし仕組み幕(0:16–0:25)だけは、ループを回る信号とドットの一斉点灯がPowerPointで再現できないため、HTML版を画面収録して差し込む

## 構成と原稿(日本語)

| 時間 | 幕 | 画面 | ナレーション |
|---|---|---|---|
| 0:00–0:03 | ⓪ タイトル | 大見出し **Own Your Intelligence**<br>小さく **Open-weight models × Company Brain**<br>最下部に SenpAI ロゴ | Own your intelligence. |
| 0:03–0:16 | ① 課題 | 破線の「社外秘」の箱。外から `AI` の矢印が当たって弾かれる → 箱の中で 100年のタイムライン・KAIZEN・20万人のドットが順に点く。小さく「私たちがいた自動車メーカー」 | 会社で一番価値のある知見ほど、社外秘で外に出せない。だからAIには載らない。100年分の設計知見も、KAIZENも、20万人の経験も、ぜんぶ社内に閉じたままです。 |
| 0:16–0:25 | ① 仕組み | 課題幕と**同じ破線の箱**。今度は中にループ図(却下 → チケット → Factory → Brain/Agent更新)が回る → 1つ光ったドットから全体が光る。箱は最後まで閉じたまま | 答えは、open-weightのモデルを社内に置くこと。知見は外に出ないまま、一人の却下が、会社の知能になる。 |
| 0:25–0:42 | ② デモ・CAD | 設計画面。R5→R3 → Brainの `FLG-2019-10` ノードが発光し、警告バナーへ線が伸びる → Reject → 理由選択 → #128バッジ | R5をR3へ。AIが止めます。根拠はCompany Brain、社内に蓄えた過去の不具合記録です。「この形状は2019年に割れている」。設計者の操作を見て、自社の失敗履歴から警告する。でも設計者には理由がある。Reject。「法規が変わった」。チケット#128。 |
| 0:42–1:01 | ② デモ・Factory | Factory画面。工程1→9。3並列のfan-out、QA差し戻しの赤、承認クリック | ここからは、事前に組んだSoftware Factoryが動きます。法規を調べ、旧版との差分を取り、Brain・Agentのどこを更新するか決め、3つのAgentが並列で計画する。実装、QA、落ちたら差し戻す。最後は人間の承認でDeploy。 |
| 1:01–1:12 | ② デモ・戻り | 設計画面。Brainノード出現 → Agent v1.1 → アンバー経路 → 再操作で新しい警告 | 戻ると、Brainにノードが増え、法規認証Agentはv1.1、構造設計Agentへの経路ができている。もう一度R3にすると、警告が変わっています。 |
| 1:12–1:20 | ③ チーム | 3人の顔写真。肩書きはテキストのみ(北河・鈴木「大手自動車メーカー 設計」／高畠「経営20年」)。ロゴは入れない | 私たちは3人。北河と鈴木は、その設計現場そのものにいました。高畠は20年の経営経験。 |
| 1:20–1:30 | ③ 締め | 破線の箱がもう一度出て、中のBrain/Agentが育つ → **Own Your Intelligence** 再掲 | 一人の却下が、20万人の知能になる。20万人を、20万乗に。しかも、何ひとつ外には出ない。自分の知能を持つ会社へ。 |

## English narration

発表物は英語。日本語は意図の確認用、**こちらが収録する原稿**。

| Time | Act | Narration |
|---|---|---|
| 0:00–0:03 | ⓪ Title | Own your intelligence. |
| 0:03–0:16 | ① Problem | A company's most valuable knowledge is the one thing it can't let out. So the AI never sees it. A hundred years of design, kaizen, 200,000 people — all locked inside. |
| 0:16–0:25 | ① How it works | Our answer: open-weight models, running inside the company. Nothing leaves. One engineer rejects a suggestion — and the whole company learns. |
| 0:25–0:42 | ② Demo・CAD | R5 to R3. The AI stops him. The warning comes from the Company Brain — the company's own record of past failures. "This geometry cracked in 2019." Not a generic model. Its own history. But the engineer has a reason. Reject. "The regulation changed." Ticket 128. |
| 0:42–1:01 | ② Demo・Factory | From here, a Software Factory we built in advance takes over. It researches the regulation, diffs it against the old version, decides what in the Brain and the Agents to update, and three Agents plan in parallel. Build. QA. If it fails, send it back. Then a human approves, and it deploys. |
| 1:01–1:12 | ② Demo・Return | Back in the workspace: a new node in the Brain, the regulation Agent at v1.1, a new path to the structures Agent. Try R3 again — the warning has changed. |
| 1:12–1:20 | ③ Team | There are three of us. Kitagawa and Suzuki lived in that design room. Takabatake brings twenty years of running companies. |
| 1:20–1:30 | ③ Closing | One rejection becomes the intelligence of 200,000 — 200,000, to the power of 200,000. And none of it ever leaves. |

### 英語版の注意点

- 約2.5ワード/秒。英語のナレーションはこれが聞き取れる上限で、これ以上詰めると早口に聞こえる
- **日本語版と英語版で幕の区切りは同じ**。以前は `200,000 to the power of 200,000` が収まらず1秒ずれていたが、この一文を締め幕に移したのでずれは解消した
- `200,000` は "two hundred thousand" と読む。"two-hundred K" のような省略はしない
- 課題幕の `the one thing it can't let out` が主張。ここだけは間を取って、他を巻いてでも立てる
- 英語の課題幕には「私たちがいた自動車メーカー」に当たる一人称が入らない(32ワードに収まらない)。**当事者性は画面のキャプションで担保する**。巻きが出たら `We came from one —` を入れてもよい
- 人名のローマ字表記 (Kitagawa / Suzuki / Takabatake) は本人確認が必要
- 日本語版を直したら、英語版も必ず同じコミットで直す。片方だけ更新すると収録時にどちらが正か分からなくなる

## 物語の軸

主張は1つ。**会社で一番価値のある知見ほど外に出せない。だからAIに載らない。** 残りはすべてこの補強。

- **社外秘(主張)**: 価値と秘匿性は比例する。価値があるから外に出せず、外に出せないからAIが触れない。この矛盾が大企業でAIが本気で効かない理由
- **100年 / KAIZEN / 20万人(裏付け)**: 「その知見とは具体的に何か」を3つで示すだけの役割。語りの主役にはしない。100年分の設計知見、毎日少しずつ良くする文化、20万人分の経験 — いずれも箱の中にある
- **open-weightを社内に置く(答え)**: 知見を外に出すのではなく、モデルを中に入れる。箱は閉じたまま、中で知能が育つ
- **20万人を20万乗に(締め)**: 一人の判断が全員の知能になる。足し算ではなく掛け算

### 破線の箱を通し記号にする

課題幕・仕組み幕・締め幕で**同じ破線の「社外秘」の箱**を出す。

1. 課題幕: 箱は壁。外からAIの矢印が当たって弾かれる
2. 仕組み幕: 同じ箱の**中**でループが回る。箱は閉じたまま
3. 締め幕: 箱の中のBrain/Agentが育っている

同じ図形の意味が「壁 → 器」に反転するのが、このピッチの構造そのもの。90秒で論理を言い切る余裕はないので、図形の再利用で担保する。

人口減少(2026年に人が減る)の論点は落とした。社外秘の話と並べると主張が2つになり、13秒ではどちらも立たない。

### 社名・ロゴの扱い

**動画中で特定企業の社名とロゴは一切使わない。** 課題幕は「私たちがいた自動車メーカー」、チーム幕は「大手自動車メーカー 設計」と表記する。

- 「私たちがいた」という言い方にすることで、社名を出さずに当事者性だけを残せる。第三者の事例紹介に見えないようにするのがここの要点
- 画面にも年号(1926/2026)は出さず、タイムラインは「100年」の幅としてのみ見せる
- KAIZEN は業界で広く使われる一般語なのでそのまま使う

## 時間配分の考え方

- 約6.3字/秒。巻いたら締め幕の「自分の知能を持つ会社へ」を削る
- デモは47秒(CAD 17s / Factory 19s / 戻り 11s)
- **課題幕を13秒に増やした**。主張を置く幕なので、タイトルを1秒・チーム幕を1秒削ってここに回している。タイトルは3語しかなく、チーム幕は名前3つなので、どちらも削っても痩せない
- **締め幕を10秒に増やした**。`200,000 to the power of 200,000` を仕組み幕から移したため
- タイトルは0:03で切り上げ、1:20の締めで再掲してサンドイッチにする。90秒でも主張が1つに見える

## 画面側のメモ

- **警告の根拠を画面で見せる**: 警告が出る瞬間に右上Brainの `FLG-2019-10` ノードを発光させ、そこから警告バナーへ細い線を伸ばす。ナレーションで「Company Brain」と言う瞬間に同期させる
- **帰属表示**: 警告バナー内に `出典: FLG-2019-10 / 品質保証Agent` を小さく入れる。1:12の「法規認証Agentと構造設計Agentの協議結果」と呼応し、同じ設計思想に見える
- **Factoryの19秒**: 工程1〜4は実LLMで遅いので2〜4倍速＋「fast-forward」テロップ。工程6のQA差し戻しと工程8の承認クリックだけ等速(ここが信頼の山)
- **免責テロップ**: 「UN-R100 ／ 改定内容はデモ用の想定」を0:25以降の画面隅に小さく常時表示
- **効果音**: 0:40のチケット発行、0:55前後のQA差し戻し、1:09の新しい警告 の3箇所に当てる
- **チーム幕**: 8秒しかないので顔写真は静止画で置き、ナレーションだけで流す
- **タイトルの組み**: サブタイトルの `×` は乗算記号。`Open-weight models × Company Brain` は読まずに見せるだけにする
- **弾かれるAI**: 課題幕で箱の外から当たる矢印は、跳ね返るのではなく**境界で消す**。跳ね返りはAIが攻撃側に見える。消えるだけなら「届かない」が伝わる
- **20万乗の見せ方**: 課題幕で置いた20万のドットを仕組み幕でそのまま使い、1つ光る → ループを1周 → 全体が光る、という順にする。「足し算ではなく掛け算」をナレーションより先に画面で理解させる
- **当事者性のキャプション**: 課題幕の箱の下に小さく「私たちがいた自動車メーカー / the automaker we came from」。英語ナレーションに一人称が入らない分をここで埋める

## 未確定事項

- **人名のローマ字表記**: Kitagawa / Suzuki / Takabatake は推定。本人確認が必要
- **「20万人」の定義**: 単体／グループ／国内連結のいずれか未確定。出典を決めてから言い方を揃える(現状は「国内で20万人」)
- **特定可能性の許容範囲**: 社名とロゴは使わない方針で確定。ただし「100年 + 20万人 + KAIZEN」の組み合わせは実質的に特定可能。社内ルールが社名・商標の使用禁止であれば現状で問題ないが、「特定できる言及の禁止」まで含む場合は、100年・20万人の数字自体を抽象化する(「100年近く」「十数万人規模」)必要がある
