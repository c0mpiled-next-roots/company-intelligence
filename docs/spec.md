# SenpAI — Own Your Intelligence デモ仕様

対象RFS: YC「Own Your Intelligence」(Jon Xu)
前回作品: Company Brain をテーマにした SenpAI(https://t-company-brain.vercel.app/)

## コンセプト

設計者が普段の設計作業の中でAIの提案を却下すると、その理由がチケットになる。
事前に組んだ Software Factory がチケットをきっかけに動き、Company Brain・Agent・Agent同士の関係を更新する。
会社の intelligence が、借り物ではなく自社の資産として育っていく様子を見せる。

### このデモが示す3つの仕組み

| 仕組み | デモでの見え方 |
|---|---|
| Backpropagation(現場から上流への書き戻し) | 設計者の Reject という現場のシグナルが、上流の Brain・Agent・経路に書き戻される |
| Forgetting / Reinforcement(忘却と強化) | 新しい法規が入っても過去の不具合(FLG-2019-10)は消さない。「R5推奨」というルールの重みは下がり、「R3で割れた」という事実は残る。警告文の変化で見せる |
| Owned models(自社モデルの所有) | 各Agentは会社が所有するモデル(またはその差分)。v1.0 → v1.1 は、自社データでモデルを更新したことを表す |

人の異動に合わせて知識が移る仕組み(Transfer)は今回は作らない。発表の締めで「次の構想」として触れる。

## 画面の言語

- 発表物が英語なので、画面の文言はすべて英語にする
- この仕様書は日本語で書き、画面に出す文言だけ英語で併記する

## 画面構成

1つのアプリの中で2画面を切り替える(URLは1つ)。

### 1. 設計画面(前回の SenpAI の見た目を引き継ぐ)

- 左: CAD ワークスペース(板厚スライダー、R部の選択)
  - 初期値: 板厚 10mm、R5
- 右上: Company Brain(知識グラフ)
  - ノードには出所を表示する(例: `Source: #128 / Designer reject / 2026-12-05`)
- 右下: Agents(部門ごとのAgentがニューロンのようにつながる網)
  - 見た目は「脳型」: 部門を点線の円で囲んだ島として描き、島の中にAgent(ニューロン)を置く
  - 島: Design(青)/ Manufacturing(紫)/ Governance(ティール)
  - Agent同士の相談経路を線で結ぶ。新しくできた経路はアンバー色で、信号が流れるアニメーションを付ける
- ヘッダー: 発行中のチケットのバッジ
- 画面の隅: リセットボタン(デモを最初の状態に戻す。リハーサル用)

### 2. Software Factory 画面

- GitHub Actions のように、チケットのイベントをきっかけに工程が順に動く
- 工程の並びと、選択中の工程の出力ログを表示
- 工程は自動で順に進む。止まるのは「人間の承認」だけ

## デモの流れ

1. 設計者がRを R5 → R3 に変える
2. AIが警告する: `R3 has a cracking history (FLG-2019-10). Revert to R5 recommended.`
3. 設計者が Reject する
4. AIが `Why did you reject?` と選択肢を出す(自由入力欄あり)
   - `Unavoidable to avoid interference`
   - `Strength verified by CAE`
   - `Regulation changed` ← 設計者が選ぶ
5. 続けて1問だけ聞く: `Which regulation?` 候補として `UN-R100` を出し、設計者がタップする
6. チケット #128 が発行される
   - 種別: `New regulation`
   - ゴール: 同じ操作をしたときに、新しい法規を踏まえた警告に変わること
   - 添付: UN-R100 の改定通知(デモ用の想定文。下記「題材の法規」)
7. `Open in Software Factory` で Factory 画面に切り替わり、工程が流れる(下記)
8. QA を通過したら Before/After を見せる(設計画面を縮小して左右に並べ、変更前後の動きを再生する)
9. 人間(設計部長)が承認すると Deploy される
10. `Back to design` で戻ると、Brain・Agent・関係の更新がアニメーションで反映される
11. 同じ操作(R5 → R3)をもう一度すると、警告が変わっている
    - `R3 has a cracking history, but the new UN-R100 requires R3 → keep 10mm thickness and add a rib to secure strength.`

### 設計画面に戻ったときの演出

戻った瞬間に、次の順で1つずつ光らせる(全体で約3秒)。

1. ヘッダーに `✓ #128 Deployed` と変更数のチップ(`Brain +1` / `Agent updated 1` / `Link +1`)
2. Brain に「UN-R100 改定」ノードが現れ、△R5→R3 のノードと線で結ばれる。出所(#128 / Designer reject)も表示する
3. FLG-2019-10 のノードは残したまま、「R5推奨」の線だけ細くなる(Forgetting / Reinforcement)
4. 法規認証Agentが脈打ち、バージョンが v1.1 に上がる
5. 法規認証Agent → 構造設計Agent の経路がアンバー色で引かれる

同じ操作(R5 → R3)をもう一度したとき:

1. 新しい経路に信号が流れる(Agent同士が相談している様子)
2. 新しい警告が出る。末尾に `Consulted: Regulatory Agent × Structural Design Agent` と出所を添える

## Software Factory の工程

| # | 工程 | やること | 本番での動かし方 |
|---|---|---|---|
| 1 | 法規の読み込み | チケットに添付された改定通知を読み、要点をまとめる | LLMで実際に動かす |
| 2 | 差分の棚卸し | 旧版と比べて、どこがどう変わったかを洗い出す | LLMで実際に動かす |
| 3 | ゴール設定 | Brain・Agent・関係のどこを、どういう状態に更新するかを決める | LLMで実際に動かす(出力形式は下記) |
| 4 | 計画(3並列) | Brain担当・Agent担当・関係担当が、それぞれ実装計画を立てる | LLMで実際に動かす(出力形式は下記) |
| 5 | 実装 | 計画に沿って更新する | 事前に用意した結果を再生 |
| 6 | QA | 必要なテストをする。漏れがあれば実装へ差し戻す | 事前に用意した結果を再生(1回差し戻す演出を入れる。下記) |
| 7 | Before/After | どこがどう変わるかを、動きで見せる | 設計画面を縮小して並べ、台本どおりに再生 |
| 8 | 人間の承認 | 承認すると Deploy に進む | 実際にボタンを押す |
| 9 | Deploy | 設計画面に反映する | 実際に反映する |

### 工程1: 法規の読み込み

- LLMにWeb検索はさせない。実在の UN-R100 を調べさせると、想定した改定が見つからないため
- チケットに添付された改定通知(デモ用の想定文)を「最新版」として渡し、要点をまとめさせる
- 社外の情報を自社の知識に取り込む工程として見せる

### 工程3・4: 出力形式を決めておく

LLMが自由に書くと、事前に用意した実装(工程5)と話が合わなくなる。そこで更新先の候補を固定し、LLMはその中から選んで理由を書く。出力はJSONにする。

更新先の候補:

| 種類 | 対象 | 更新後の状態 |
|---|---|---|
| `brain_node` | UN-R100 改定 | 追加。△R5→R3 と結ぶ |
| `brain_edge_weight` | FLG-2019-10 → R5推奨 | 重みを下げる(ノードは消さない) |
| `agent_version` | 法規認証 | v1.0 → v1.1 |
| `agent_link` | 法規認証 → 構造設計 | 追加 |

出力例(工程3):

```json
{
  "goal": "Same R5→R3 action should produce a warning that reflects the new UN-R100.",
  "updates": [
    { "type": "brain_node", "target": "UN-R100 revision", "reason": "..." },
    { "type": "brain_edge_weight", "target": "FLG-2019-10 -> R5 recommended", "reason": "..." },
    { "type": "agent_version", "target": "Regulatory", "to": "v1.1", "reason": "..." },
    { "type": "agent_link", "target": "Regulatory -> Structural Design", "reason": "..." }
  ]
}
```

### 工程6: QA の差し戻し

- 1回目の QA で、回帰テストの漏れが見つかる: `Regression missing: FLG-2019-10 cracking history must still be cited.`
- 実装へ差し戻し、2回目で通過する
- 「新しい法規を入れても、過去の知識は捨てない」というメッセージになる(Forgetting / Reinforcement)

### LLMが遅いとき・失敗したとき

- 工程1〜4は、LLMの応答が10秒を超えるか失敗したら、事前に録っておいた出力に自動で切り替える
- 切り替えたことは画面に出さない(ログにだけ残す)

## 題材の法規

- 実在の法規名を使い、改定の中身はデモ用の想定とする
- 候補: UN-R100(電動車の電池の安全)
- 想定する改定: 電池ブラケット周辺のクリアランス要件が新設され、R5では満たせずR3が必要になる
- 画面には `Revision content is hypothetical for this demo.` と小さく明記する

## Agentの一覧(3部門・7体)

| 部門(島の色) | Agent(画面の表記) | 役割 |
|---|---|---|
| 設計本部 Design(青) | 構造設計 `Structural Design` | 形状・板厚・Rなどの設計判断 |
| 設計本部 Design(青) | CAE `CAE` | 強度・剛性の解析 |
| ものづくり Manufacturing(紫) | 生産技術 `Production Engineering` | 成形性・加工性の判断 |
| ものづくり Manufacturing(紫) | 品質保証 `Quality Assurance` | 過去の不具合との照合 |
| ものづくり Manufacturing(紫) | 調達 `Procurement` | 材料・部品の手配可否 |
| ガバナンス Governance(ティール) | 法規認証 `Regulatory` | 法規への適合判断(今回のチケットで v1.1 に更新) |
| ガバナンス Governance(ティール) | 安全衛生 `Safety` | 作業・製品の安全 |

今回のチケットで新しくできる経路: 法規認証 → 構造設計

## 90秒デモ動画の配分

| 時間 | 内容 | 画面 |
|---|---|---|
| 0〜15秒 | 問題提起: 会社の知識が借り物のAIに閉じている。現場の判断が知識に戻らない | タイトル → 設計画面 |
| 15〜35秒 | R5 → R3、警告、Reject、理由の選択、チケット #128 発行 | 設計画面 |
| 35〜65秒 | Factory の工程が流れる(工程1〜4は実際のLLM出力、工程5〜7は早送り)、QAの差し戻し、承認 | Factory 画面 |
| 65〜85秒 | 設計画面に戻り、更新の演出 → 同じ操作で警告が変わる | 設計画面 |
| 85〜90秒 | 締め: Own your intelligence. 次の構想(人の異動に合わせた知識の移動、Agentごとの自社モデル) | 設計画面 |

ナレーションは英語。
