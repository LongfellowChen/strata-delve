# 千潮破陣 音效庫（audio-library）v1.2.0

給《千潮破陣》（weird-25d-lab）使用的免費音效／配樂庫。**全部素材都是真人錄製或人工製作的 CC0／CC-BY 素材，沒有任何 AI 生成音訊。**
所有遊戲用檔案都已轉成 **MP3**，在 macOS Safari/WebKit（含 macOS 12.7.6）、Chrome、iOS、Android 都能用 `AudioContext.decodeAudioData` 解碼。請不要改回 OGG，因為 macOS 的 Safari 無法解碼 Ogg Vorbis。

## 資料夾結構

```
audio-library/
├── manifest.json        # 程序化播放設定：每個事件的變體清單、音高範圍、音量、冷卻、同時發聲上限、疊層提示、BGM 設定
├── CREDITS.md           # 每個來源包與每首曲子的作者、授權、網址，以及每個檔案的來源對照
├── README.md            # 本說明
├── sfx/
│   ├── sword_swing/     # 揮劍風聲（6 個變體）
│   ├── sword_hit/       # 劍刃命中／金屬交擊（6）
│   ├── heavy_hit/       # 重擊（3，重拳＋金屬／板甲疊層）
│   ├── boss_attack/     # BOSS 劈砍（3，揮砍＋重擊＋金屬板預混）
│   ├── boss_summon/     # BOSS 登場重擊＋低沉鐘殘響（2，v1.2.0）
│   ├── monster_death/   # 骷髏／骨頭散落死亡聲（4）
│   ├── player_hurt/     # 主角受擊（3）
│   ├── footstep/        # 腳步（6）
│   └── ui_click/        # UI 點擊（3）
├── bgm/
│   ├── dungeon_loop.mp3      # 地下城探索／戰鬥：Great Labyrinth — MintoDog（CC0），132.75 秒
│   ├── boss_loop.mp3         # BOSS 戰：Blackmoor Colossus Loop — Matthew Pablo（CC-BY 3.0），116.65 秒
│   └── dungeon_ambience.mp3  # 洞窟環境底噪：Dark Cavern Ambient — Paul Wortmann（CC0），25 秒
└── _sources/ _tools/    # 原始下載檔與轉檔腳本（不會打包進 audio_library_pack.zip）
```

## manifest.json 欄位說明

- `sfx.<事件>.files`：這個事件可用的變體檔案。播放時隨機挑一個，並避免連續兩次挑到同一個。
- `pitchMin` / `pitchMax`：每次播放隨機的 `playbackRate` 範圍，避免重複聽起來像機關槍。
- `gain`：這個事件的音量係數。
- `cooldownMs`：同一個事件在這段時間內再次觸發會被忽略，避免大量敵人同時死亡時爆音。
- `maxPolyphony`：同一事件最多同時發聲數，超過時停止最早播放的那個。
- `layer`：疊層提示。可以是疊另一個事件（例如 `sword_hit` 偶爾疊 `heavy_hit`），也可以是程序化合成音（例如 `sub_thump`：用 OscillatorNode 產生正弦波，頻率從 freqStartHz 快速滑到 freqEndHz，並做指數衰減，替重擊加上低頻衝擊感）。
- `filter`：可選的濾波器抖動提示（每次隨機中心頻率）。
- `bgm.<dungeon|boss|ambience>`：`file`、`gain`、`loop`、`crossfadeSec`，以及曲名、作者、授權。

## 程序化播放建議（給串接引擎的人）

1. 建立 `master → DynamicsCompressor（limiter）`，底下分 `sfxBus` 與 `bgmBus`。
2. SFX：依 manifest 隨機變體＋隨機音高，必要時加上 `layer`。
3. BGM：地下城與 BOSS 兩軌同時循環播放，用 GainNode 交叉淡化（建議 1.5–2.5 秒）。BOSS 登場時淡入 `boss`、淡出 `dungeon`；BOSS 死亡後再切回來。`ambience` 以低音量一直墊在底下。
4. MP3 循環：建議用兩個 AudioBufferSourceNode 交替播放並交叉淡化，避免 MP3 編碼延遲造成接縫空隙。

## 如何擴充音效庫

1. 只接受 **CC0** 或 **CC-BY 3.0/4.0** 的素材，不接受 NC、ND、OGA-BY、GPL 或來源不明的素材。把下載的原始包放進 `_sources/`。
2. 在 `CREDITS.md` 新增一列：來源包、作者、授權、網址。
3. 轉成遊戲用 MP3（SFX 建議流程）：
   ```bash
   # 去除前後靜音 → 峰值正規化 → 轉 44.1kHz 128kbps MP3
   ffmpeg -i input.wav -af "silenceremove=start_periods=1:start_threshold=-40dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse" trimmed.wav
   ffmpeg -i trimmed.wav -ar 44100 -ac 2 -c:a libmp3lame -b:a 128k sfx/<分類>/<事件>_NN.mp3
   ```
   也可以直接修改 `_tools/build_sfx.py` 裡的 `LIB` 清單後重新執行。
4. BGM 用兩段式 `loudnorm` 正規化到約 -16 LUFS，再轉 128 kbps MP3（見 `_tools/build_bgm.py`）。
5. 把新檔案加到 `manifest.json` 對應事件的 `files`；新事件就新增一個 key，並填上 pitch、gain、cooldown、polyphony。
6. 用 `ffprobe <檔案>` 確認是 mp3、44100 Hz，然後重新打包：
   ```bash
   zip -r audio_library_pack.zip manifest.json CREDITS.md README.md sfx bgm
   ```
