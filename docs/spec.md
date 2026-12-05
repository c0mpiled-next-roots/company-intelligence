# SenpAI — Own Your Intelligence demo spec / SenpAI — Own Your Intelligence デモ仕様

Target RFS: YC "Own Your Intelligence" (Jon Xu)
Previous work: SenpAI, themed on Company Brain (https://t-company-brain.vercel.app/)

> 対象RFS: YC「Own Your Intelligence」(Jon Xu)
> 前回作品: Company Brain をテーマにした SenpAI(https://t-company-brain.vercel.app/)

## Concept / コンセプト

When a designer rejects an AI suggestion during their normal design work, the reason becomes a ticket.
A Software Factory, set up in advance, is triggered by the ticket and updates the Company Brain, the Agents, and the relationships between Agents.
It shows the company's intelligence growing as the company's own asset, not something borrowed.

> 設計者が普段の設計作業の中でAIの提案を却下すると、その理由がチケットになる。
> 事前に組んだ Software Factory がチケットをきっかけに動き、Company Brain・Agent・Agent同士の関係を更新する。
> 会社の intelligence が、借り物ではなく自社の資産として育っていく様子を見せる。

## What the demo shows / このデモが示す仕組み

The flow above follows the idea of KAIZEN: each person's daily judgment on the floor makes the whole company better. The demo shows three mechanisms behind it.

| Mechanism | How it appears in the demo |
|---|---|
| Backpropagation | A designer's Reject, a signal from the floor, is written back upstream into the Brain, the Agents, and the routes between them (ticket #128) |
| Forgetting / Reinforcement | Adding the new regulation does not erase the past defect (FLG-2019-10). The new warning still cites the cracking record, while the recommendation changes from "revert to R5" to "keep R3 and add ribs" |
| Owned models | Each Agent is a model the company owns. The Regulatory Agent going from v1.0 to v1.1 means the company updated its own model with its own data |

Moving knowledge along with people when they transfer between departments (Transfer) is out of scope for this demo. Mention it as the next step in the pitch.

> 上の流れは KAIZEN の考え方に沿っている。現場の一人ひとりの日々の判断が、会社全体を良くする。デモでは、その裏にある3つの仕組みを見せる。
>
> | 仕組み | デモでの見え方 |
> |---|---|
> | Backpropagation(現場から上流への書き戻し) | 設計者の Reject という現場のシグナルが、上流の Brain・Agent・経路に書き戻される(チケット #128) |
> | Forgetting / Reinforcement(忘却と強化) | 新しい法規を入れても、過去の不具合(FLG-2019-10)は消さない。新しい警告も割れ実績に触れたうえで、推奨が「R5に戻す」から「R3のままリブを追加」に変わる |
> | Owned models(自社モデルの所有) | 各Agentは会社が所有するモデル。法規認証Agentの v1.0 → v1.1 は、自社データで自社のモデルを更新したことを表す |
>
> 人の異動に合わせて知識が移る仕組み(Transfer)は、このデモでは作らない。発表で「次の一手」として触れる。

### Open skeleton, private intelligence / 骨格は公開、中身は非公開

Another next step: the skeleton can be opened while the contents stay private. Another company, such as Honda, could use the same skeleton and grow its own intelligence inside it.

| Can be opened (skeleton) | Stays private (contents) |
|---|---|
| Department islands and Agent role types | Brain contents (e.g. defect records like FLG-2019-10) |
| Factory steps and the ticket format | Each Agent's model and its updates (what is inside v1.1) |
| Update candidates and schemas (brain_node / agent_version / agent_link) | Which Reject became which knowledge, and the weights of actual routes between departments |

The actual routes between departments reveal how the organization works, so only role types and schemas are opened.

> もう一つの次の一手: 中身は非公開のまま、骨格は公開できる。Honda のような他社が同じ骨格を使い、その中で自社の intelligence を育てる未来。
>
> | 公開してよい骨格 | 非公開のまま持つ中身 |
> |---|---|
> | 部門の島と、Agent の役割の型 | Brain の中身(FLG-2019-10 のような不具合記録) |
> | Factory の工程と、チケットの形式 | 各 Agent のモデルと、その更新(v1.1 の中身) |
> | 更新先の候補とスキーマ(brain_node / agent_version / agent_link) | どの Reject がどの知識になったか、部門間の実際の経路の重み |
>
> 部門間の実際の経路は組織の内情そのものなので、公開するのは役割の型とスキーマまでにする。

## Screen layout / 画面構成

Switch between two screens within one app (one URL).

> 1つのアプリの中で2画面を切り替える(URLは1つ)。

### 1. Design screen (keeps the look of the previous SenpAI) / 設計画面(前回の SenpAI の見た目を引き継ぐ)

- Left: CAD workspace (thickness slider, fillet (R) selection)
- Top right: Company Brain (knowledge graph)
- Bottom right: Agents (a network where each department's Agents connect like neurons)
  - "Brain-shaped" look: each department is drawn as an island enclosed by a dotted circle, with its Agents (neurons) inside
  - Islands: Design HQ (blue) / Manufacturing (purple) / Governance (teal)
  - Lines connect the consultation routes between Agents. New routes are amber, with an animation of a signal flowing along them
- Header: badge for the issued ticket

> - 左: CAD ワークスペース(板厚スライダー、R部の選択)
> - 右上: Company Brain(知識グラフ)
> - 右下: Agents(部門ごとのAgentがニューロンのようにつながる網)
>   - 見た目は「脳型」: 部門を点線の円で囲んだ島として描き、島の中にAgent(ニューロン)を置く
>   - 島: 設計本部(青)/ ものづくり(紫)/ ガバナンス(ティール)
>   - Agent同士の相談経路を線で結ぶ。新しくできた経路はアンバー色で、信号が流れるアニメーションを付ける
> - ヘッダー: 発行中のチケットのバッジ

### 2. Software Factory screen / Software Factory 画面

- Like GitHub Actions, the steps run in order, triggered by a ticket event
- Shows the sequence of steps and the output log of the selected step

> - GitHub Actions のように、チケットのイベントをきっかけに工程が順に動く
> - 工程の並びと、選択中の工程の出力ログを表示

## Demo flow / デモの流れ

1. The designer changes R from R5 → R3
2. The AI warns: "R3 has a past cracking defect (FLG-2019-10). Reverting to R5 is recommended" (「R3は過去に割れ不具合あり(FLG-2019-10)。R5に戻すことを推奨」)
3. The designer Rejects
4. The AI offers options: "Is this the reason you Rejected?" (「Rejectした理由はこれですか？」) (with a free-text field)
   - Unavoidable to avoid interference
   - Strength already confirmed with CAE
   - The regulation changed ← the designer picks this
5. Ticket #128 is issued
   - Type: new regulation compliance
   - Goal: the same operation produces a warning that reflects the new regulation
6. "Open in Software Factory" (「Software Factory で開く」) switches to the Factory screen, and the steps run (below)
7. Once QA passes, show Before/After (shrink the design screen, place two side by side, and replay the behavior before and after the change)
8. When a human (Head of Design) approves, it is Deployed
9. Going back with "Back to design screen" (「設計画面に戻る」), the updates to the Brain, Agents, and relationships are reflected with animation
10. Doing the same operation (R5 → R3) again, the warning has changed
    - "R3 has a record of cracking. But the new regulation requires R3 → keep 10 mm thickness + add ribs to secure strength" (「R3は割れ実績あり。ただし新法規でR3が必要 → 板厚10mm維持＋リブ追加で強度を確保」)

> 1. 設計者がRを R5 → R3 に変える
> 2. AIが警告する: 「R3は過去に割れ不具合あり(FLG-2019-10)。R5に戻すことを推奨」
> 3. 設計者が Reject する
> 4. AIが「Rejectした理由はこれですか？」と選択肢を出す(自由入力欄あり)
>    - 干渉回避のためやむを得ない
>    - CAEで強度確認済み
>    - 法規が変わった ← 設計者が選ぶ
> 5. チケット #128 が発行される
>    - 種別: 新規法規対応
>    - ゴール: 同じ操作をしたときに、新しい法規を踏まえた警告に変わること
> 6. 「Software Factory で開く」で Factory 画面に切り替わり、工程が流れる(下記)
> 7. QA を通過したら Before/After を見せる(設計画面を縮小して左右に並べ、変更前後の動きを再生する)
> 8. 人間(設計部長)が承認すると Deploy される
> 9. 「設計画面に戻る」で戻ると、Brain・Agent・関係の更新がアニメーションで反映される
> 10. 同じ操作(R5 → R3)をもう一度すると、警告が変わっている
>     - 「R3は割れ実績あり。ただし新法規でR3が必要 → 板厚10mm維持＋リブ追加で強度を確保」

### Effects when returning to the design screen / 設計画面に戻ったときの演出

The moment you return, light these up one at a time in this order (about 3 seconds in total).

> 戻った瞬間に、次の順で1つずつ光らせる(全体で約3秒)。

1. In the header, "✓ #128 Deployed" (「✓ #128 Deploy済み」) and a chip with the change counts (Brain +1 / Agent updated 1 / route +1)
2. The "UN-R100 revision" (「UN-R100 改定」) node appears in the Brain and is connected by a line to the △R5→R3 node
3. The Regulatory Agent pulses and its version goes up to v1.1
4. The route Regulatory Agent → Structural Agent is drawn in amber

> 1. ヘッダーに「✓ #128 Deploy済み」と変更数のチップ(Brain +1 / Agent 更新 1 / 経路 +1)
> 2. Brain に「UN-R100 改定」ノードが現れ、△R5→R3 のノードと線で結ばれる
> 3. 法規認証Agentが脈打ち、バージョンが v1.1 に上がる
> 4. 法規認証Agent → 構造設計Agent の経路がアンバー色で引かれる

When the same operation (R5 → R3) is done again:

> 同じ操作(R5 → R3)をもう一度したとき:

1. A signal flows along the new route (showing the Agents consulting each other)
2. A new warning appears. At the end, its source is added: "Result of consultation between the Regulatory Agent and the Structural Agent" (「法規認証Agentと構造設計Agentの協議結果」)

> 1. 新しい経路に信号が流れる(Agent同士が相談している様子)
> 2. 新しい警告が出る。末尾に「法規認証Agentと構造設計Agentの協議結果」と出所を添える

## Software Factory steps / Software Factory の工程

| # | Step<br>工程 | What it does<br>やること | How it runs in the real demo<br>本番での動かし方 |
|---|---|---|---|
| 1 | Regulation research<br>法規調査 | Research the latest regulation<br>最新の法規を調べる | Actually run with an LLM<br>LLMで実際に動かす |
| 2 | Diff inventory<br>差分の棚卸し | Compare with the old version and list what changed and how<br>旧版と比べて、どこがどう変わったかを洗い出す | Actually run with an LLM<br>LLMで実際に動かす |
| 3 | Goal setting<br>ゴール設定 | Decide which parts of the Brain, Agents, and relationships to update, and to what state<br>Brain・Agent・関係のどこを、どういう状態に更新するかを決める | Actually run with an LLM<br>LLMで実際に動かす |
| 4 | Planning (3 in parallel)<br>計画(3並列) | The Brain, Agent, and relationship owners each make an implementation plan<br>Brain担当・Agent担当・関係担当が、それぞれ実装計画を立てる | Actually run with an LLM<br>LLMで実際に動かす |
| 5 | Implement<br>実装 | Update according to the plans<br>計画に沿って更新する | Replay results prepared in advance<br>事前に用意した結果を再生 |
| 6 | QA | Run the needed tests. If anything is missing, send it back to Implement<br>必要なテストをする。漏れがあれば実装へ差し戻す | Replay results prepared in advance (with one staged send-back)<br>事前に用意した結果を再生(1回差し戻す演出を入れる) |
| 7 | Before/After | Show what changes and how, through behavior<br>どこがどう変わるかを、動きで見せる | Shrink the design screen, place them side by side, and replay per the script<br>設計画面を縮小して並べ、台本どおりに再生 |
| 8 | Human approval<br>人間の承認 | Approving moves on to Deploy<br>承認すると Deploy に進む | A button is actually pressed<br>実際にボタンを押す |
| 9 | Deploy | Reflect the changes in the design screen<br>設計画面に反映する | Actually reflected<br>実際に反映する |

## Regulation used as the subject / 題材の法規

- Use a real regulation name; the content of the revision is a demo assumption
- Candidate: UN-R100 (battery safety for electric vehicles)
- Assumed revision: a clearance requirement around the battery bracket is newly added, which R5 cannot meet, so R3 is required
- State in small text on screen: "Revision content is a demo assumption" (「改定内容はデモ用の想定」)

> - 実在の法規名を使い、改定の中身はデモ用の想定とする
> - 候補: UN-R100(電動車の電池の安全)
> - 想定する改定: 電池ブラケット周辺のクリアランス要件が新設され、R5では満たせずR3が必要になる
> - 画面には「改定内容はデモ用の想定」と小さく明記する

## Agent list (3 departments, 7 Agents) / Agentの一覧(3部門・7体)

| Department (island color)<br>部門(島の色) | Agent | Role<br>役割 |
|---|---|---|
| Design HQ (blue)<br>設計本部(青) | Structural<br>構造設計 | Design decisions on shape, thickness, R, etc.<br>形状・板厚・Rなどの設計判断 |
| Design HQ (blue)<br>設計本部(青) | CAE | Strength and stiffness analysis<br>強度・剛性の解析 |
| Manufacturing (purple)<br>ものづくり(紫) | Production<br>生産技術 | Judging formability and machinability<br>成形性・加工性の判断 |
| Manufacturing (purple)<br>ものづくり(紫) | Quality<br>品質保証 | Checking against past defects<br>過去の不具合との照合 |
| Manufacturing (purple)<br>ものづくり(紫) | Procurement<br>調達 | Whether materials and parts can be sourced<br>材料・部品の手配可否 |
| Governance (teal)<br>ガバナンス(ティール) | Regulatory<br>法規認証 | Judging regulatory compliance (updated to v1.1 by this ticket)<br>法規への適合判断(今回のチケットで v1.1 に更新) |
| Governance (teal)<br>ガバナンス(ティール) | Safety<br>安全衛生 | Work and product safety<br>作業・製品の安全 |

New route created by this ticket: Regulatory → Structural

> 今回のチケットで新しくできる経路: 法規認証 → 構造設計
