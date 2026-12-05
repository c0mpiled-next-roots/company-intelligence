# 90-second demo video / 90秒デモ動画

Builds the submission video from three sources, with no manual screen recording:

> 提出用の動画を、手作業の画面収録なしで次の3つから作る。

| Source / 素材 | Used for / 使う幕 |
|---|---|
| `docs/video-90s.md` — the English narration table (the first table with Time / Act / Narration columns) / 英語の原稿の表(Time・Act・Narration の列を持つ最初の表) | Act timing, narration, captions / 幕の時間・ナレーション・字幕 |
| `docs/slides/index.html` | Title, problem, how it works, team, closing / タイトル・課題・仕組み・チーム・締め |
| The app (`?offline=1`) driven by Playwright / Playwright で操作するアプリ本体 | CAD, Software Factory, return / CAD・Factory・戻り |

The output is `video/out/senpai-90s-draft.mp4` (1920×1080, 30 fps, 90 s) with burned-in English captions, a soft English subtitle track, and `video/out/senpai-90s-draft.en.srt`. **The video has no voice**: its audio track is silent, so a team member can record the narration over it. A TTS reading of the narration, timed to the captions, is saved next to it as `video/out/senpai-90s-narration-guide.wav` to practice the pacing. `video/out/` and `video/work/` are not committed.

> 出力は `video/out/senpai-90s-draft.mp4`(1920×1080・30fps・90秒)。英語字幕の焼き込み、切り替え可能な英語字幕トラック、`.srt` 付き。**動画に声は入れていない**(音声トラックは無音)。ナレーションはチームの誰かが動画に合わせて収録する。字幕と同じタイミングで読み上げた音声を、間合いの練習用に `video/out/senpai-90s-narration-guide.wav` として別に出す。`video/out/` と `video/work/` はコミットしない。

## Rebuild / 作り直し

Needs Node 22, `npm ci` (Playwright's Chromium), `ffmpeg`, and macOS `say`.

> Node 22・`npm ci`(Playwright の Chromium)・`ffmpeg`・macOS の `say` が必要。

Everything (about 3 minutes; builds the app and serves it on port 4318):

> 全部(約3分。アプリをビルドしてポート 4318 で配信する):

```bash
node video/make.mjs
```

Re-edit only, reusing the last takes in `video/work/capture/` (about 20 seconds):

> 収録はそのままで、編集だけやり直す(約20秒):

```bash
node video/make.mjs --no-capture
```

Capture the app from production instead of a local build:

> アプリを本番から収録する:

```bash
node video/make.mjs --url=https://company-intelligence-sigma.vercel.app
```

To hear the temporary TTS voice and the placeholder sound effects in the video itself (for a quick review), add `--voice` and `--sfx`.

> 確認用に、仮の読み上げと仮の効果音を動画に入れたいときは `--voice`・`--sfx` を付ける。

```bash
node video/make.mjs --no-capture --voice --sfx
```

When the narration in `docs/video-90s.md` changes, run the full build, not `--no-capture`: clicks in the app and slide beats are timed to the narration, so the takes must be recorded again. `TTS_VOICE` and `TTS_RATE` change the temporary voice (default `Samantha`, 130 words/min, a slow read). Captions are timed to that slow read, so each act fits even when spoken slowly; step 1 warns about any act that would need speeding up, which means the narration should be trimmed.

> `docs/video-90s.md` のナレーションを変えたら、`--no-capture` ではなく全部を作り直す。アプリのクリックとスライドの送りはナレーションに合わせて打っているので、収録し直す必要がある。仮の声は `TTS_VOICE`・`TTS_RATE` で変えられる(既定 `Samantha`、130 語/分のゆっくりした読み)。字幕はこのゆっくりした読みに合わせているので、ゆっくり喋っても各幕に収まる。速めないと入らない幕があれば工程1が警告するので、そのときは原稿を削る。

## How it works / 仕組み

| Step / 工程 | File / ファイル | What it does / 内容 |
|---|---|---|
| 1 | `steps/narrate.mjs` | Splits each act's narration into captions, reads each with `say`, lays them out inside the act's window. If an act runs long, the whole act is sped up evenly (up to ×1.3). Writes `work/timeline.json`<br>幕ごとのナレーションを字幕単位に分けて `say` で読み、幕の時間内に並べる。収まらなければ幕全体を同じ倍率で速める(最大1.3倍) |
| 2 | `steps/capture-slides.mjs` | Records the deck twice (0:00–0:25, 1:12–1:30). The deck's own step list (`STEPS`) says which words each → belongs to; it is pressed when the narration reaches those words, so new beats in the deck need no change here<br>スライドを2回に分けて録画する。どの → がどの言葉に対応するかはスライド自身のステップ一覧(`STEPS`)から読み、ナレーションがその言葉に来たときに押す。スライドのビートが増えてもこちらは直さなくてよい |
| 3 | `steps/capture-app.mjs` | Records one continuous take of the app: R5 → R3, Reject, "The regulation changed", the Factory, approval, back, R3 again. Saves the time of each click and each Factory step change<br>アプリを1テイクで録画し、クリックと Factory の工程の切り替わりの時刻を残す |
| 4 | `steps/captions.mjs` | Draws captions as transparent PNG strips in Chromium (this ffmpeg build has no text filters) and writes the `.srt`<br>字幕を Chromium で透過 PNG に描く(この ffmpeg には文字描画のフィルタがない) |
| 5 | `steps/assemble.mjs` | Cuts and speeds up the takes (edit list in `work/edl.json`), overlays captions, fast-forward badges and the disclaimer; writes a silent track (or the TTS and tones with `--voice` / `--sfx`)<br>収録を切り出し・早送りして結合し、字幕・早送り表示・免責表示を重ねる。音声は無音(`--voice`・`--sfx` で仮の声・効果音) |

Capture-only changes, applied in the recording browser and not to the app or deck: the app is 132 px shorter and the slide wordmark and team line are lifted, to leave a band for captions; the deck's disclaimer is hidden, because the video draws the same text (read from the deck) in the caption band from 0:04 to the end, app scenes included; a ring is drawn as the mouse pointer, since headless Chromium has none.

> 収録用のブラウザの中だけで変えていること(アプリとスライド自体は変えていない): 字幕帯のためにアプリの高さを 132px 縮め、スライドのロゴ文字とチームの一文を上げている。スライドの免責表示は隠し、同じ文言(スライドから読む)を動画側で 0:04 から最後まで字幕帯に出す。アプリの場面にも出すため。ヘッドレスの Chromium にはマウスポインタがないので、輪を描いて代わりにしている。

## Draft v0: what is temporary / 初版で仮のもの

| Item / 項目 | Now / いま | Needed / 必要なこと |
|---|---|---|
| Narration / ナレーション | Not in the video (silent track). Caption timing comes from a slow (130 words/min) macOS `say` (Samantha) reading. An act that doesn't fit at that pace is sped up evenly (up to ×1.3) and step 1 prints a warning for it<br>動画には入れていない(無音)。字幕のタイミングは macOS `say` のゆっくりした読み上げ(130 語/分)から決める。その速さで収まらない幕は均等に速め(最大1.3倍)、工程1が警告を出す | **Record a human voice** over the video, using the captions and `senpai-90s-narration-guide.wav` as the guide, and mix it in an editor<br>**人の声を収録する**。字幕とガイド音声に合わせて読み、編集ソフトで重ねる |
| "DRAFT v0" mark / 透かし | Bottom left, whole video<br>全編の左下 | Remove in `steps/captions.mjs` for the final cut<br>完成版では消す |
| Team photos / チームの顔写真 | Placed into the Team slide's circles at capture time from `video/private/team-<family name>.jpg`, which git ignores (faces stay out of the public history). They are cut from one group photo by `video/private/prepare-team-photos.sh`, with the people in the background removed. Without that folder the deck's initials K / S / T are shown<br>`video/private/team-<名字>.jpg`(git に入れない)を、収録時にチーム幕の丸へ差し込む。集合写真から `video/private/prepare-team-photos.sh` で切り出し、背景の人は消してある。フォルダがなければスライドのイニシャルのまま | Anyone else rebuilding the video needs the `video/private/` folder from the team<br>他の人が作り直すときは `video/private/` を受け取る |
| Sound effects / 効果音 | Not in the video by default. With `--sfx`: synthetic tones at the ticket (0:40), QA send-back (~0:56), new warning (~1:09); times are in `work/edl.json`. None at the title<br>既定では入れていない。`--sfx` で合成音を3箇所に入れる(時刻は `work/edl.json`)。タイトルの余韻の効果音はなし | Real sound effects<br>本物の効果音 |
| Factory steps 1–4 / Factory の工程1〜4 | `?offline=1`, so the header says RECORDED and each step REC<br>録画済み出力のため RECORDED / REC 表示 | For LIVE, set `OPENAI_API_KEY` and `DEMO_LIVE_TOKEN` on Vercel and capture with `#live=` (not built in yet). Output then differs per take<br>LIVE で撮るなら Vercel に環境変数を入れて `#live=` で収録(未対応)。毎回出力が変わる |

## Where the draft differs from the script / 台本と違う点

1. **Factory pacing / Factory の速さ.** The script asks for steps 1–4 at ×2–4 and the QA send-back and approval at real speed. The narration fills 16.4 of the act's 19 s and the real run takes 34 s, so the draft plays steps 1–4 and the first build at ×1.2 (to follow the narration), QA's failure at ×1.5, the second build / QA / Before-After at ×8.3, and only the approval at real speed. The badge shows the speed (`▶▶ ×1.2`), not the words "fast-forward".<br>台本は「工程1〜4を2〜4倍速、QA差し戻しと承認は等速」。ナレーションが19秒中16.4秒を占め、実際の Factory は34秒かかるため、初版は工程1〜4と1回目の実装を1.2倍(ナレーションに合わせる)、QA の失敗を1.5倍、2回目の実装〜Before/After を8.3倍、承認だけ等速にした。表示は倍率のみ。
2. **Closing visual / 締めの画面.** The script describes locking the contents, leaving only the department islands and agent role types, and cloning that skeleton into other companies. The deck's closing slide is the title again with the tagline; the draft uses it as is.<br>台本の「中身に鍵 → 骨格だけ残る → 別の会社で育つ」の演出はスライドにまだなく、タイトル再掲＋タグラインのまま使った。
3. **Closing line in two places / 締めの一文が2箇所にある.** The closing narration is read from `docs/video-90s.md`, but the tagline on the closing slide is written in `docs/slides/index.html`. When the closing line changes, change both.<br>締めのナレーションは台本から読むが、締めのスライドのタグラインはスライド側に直書き。変えるときは両方を直す。
4. **UN-R100 note / UN-R100 の注記.** The script puts "UN-R100 revision is a demo assumption" under the disclaimer from 0:25. The draft uses the app's own footer note, which sits just above the caption band during the demo acts (0:25–1:12) and is not shown after them.<br>台本は 0:25 以降、免責表示の下に UN-R100 の注記を足す。初版はアプリ自身のフッターの注記を使っており、デモの幕(0:25–1:12)の間だけ字幕帯のすぐ上に出る。
