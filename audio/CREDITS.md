# 千潮破陣 音效庫 — 授權與來源紀錄（CREDITS）

> v1.3.0（2026-12-24）：金幣拾取與開箱改用 CC0 真實金屬硬幣錄音（StarNinjas、syncopika、Kenney `handleCoins`）；機關打擊／碎裂改用 BMacZero Metal Impact Sounds（CC0）。全部為既有錄音轉 MP3，沒有 AI 生成音訊。
>
> v1.2.0（2026-12-19）：`boss_summon` 兩個檔案改用 Kenney Impact Sounds（CC0）的低頻重擊＋降音高的重鐘聲，取代原本的 Their Coming 號角（該號角自帶快速顫抖，聽起來像「嘎嘎嘎嘎」且偏長偏吵）。原本的 Their Coming 已不再使用，因此從下表移除。
>
> v1.1.0（2026-12-19）：原本的 4 個骨頭死亡聲移到 `sfx/skeleton_death/`（骷髏類專用）；`sfx/monster_death/` 改為 4 個通用、非骨頭的「倒地悶響＋泡泡破裂／消散」死亡聲，全部 CC0。

所有素材皆為 **CC0** 或 **CC-BY 3.0/4.0**，可自由用於商業與非商業作品。
本庫**沒有使用任何 AI 生成的音效或音樂**，也沒有使用 NC（非商業限定）、Mixamo 或其他專有授權素材。
下載日期：2026-12-19（台北時間）。

## 背景音樂 BGM

| 遊戲檔案 | 曲名 | 作者 | 授權 | 來源網址 | 處理 |
|---|---|---|---|---|---|
| `bgm/dungeon_loop.mp3` | Great Labyrinth (Orchestral dungeon music) | MintoDog | CC0 | https://opengameart.org/content/great-labyrinthorchestral-dungeon-music | 原始 FLAC，作者標示可循環；響度正規化至 -16.4 LUFS，轉 128 kbps MP3 |
| `bgm/boss_loop.mp3` | Blackmoor Colossus (Colossal Boss Battle Theme) — Loop 版 | Matthew Pablo | CC-BY 3.0 | https://opengameart.org/content/colossal-boss-battle-theme | 原始 Loop WAV；接縫不連續，以 1.0 秒等功率交叉淡化修復；正規化至 -16.4 LUFS，轉 128 kbps MP3 |
| `bgm/dungeon_ambience.mp3` | Dark Cavern Ambient（第 2 軌，continuous loop） | Paul Wortmann | CC0 | https://opengameart.org/content/dark-cavern-ambient | 擷取 10–37 秒，2 秒交叉淡化做成 25 秒循環；正規化至 -26.6 LUFS，轉 128 kbps MP3 |

建議署名（CC-BY 必須署名；CC0 可自願署名）：

> Music: "Blackmoor Colossus" by Matthew Pablo (CC-BY 3.0) — https://opengameart.org/content/colossal-boss-battle-theme
> Music: "Great Labyrinth" by MintoDog (CC0) — https://opengameart.org/content/great-labyrinthorchestral-dungeon-music
> Ambience: "Dark Cavern Ambient" by Paul Wortmann (CC0)

## 音效 SFX 來源包

| 來源包 | 作者 | 授權 | 來源網址 | 本庫使用的原始檔 |
|---|---|---|---|---|
| Kenney — RPG Audio | Kenney (Kenney Vleugels) | CC0 | https://kenney.nl/assets/rpg-audio | footstep00.ogg, handleCoins.ogg |
| 12 Coin Sound Effects | StarNinjas | CC0 | https://opengameart.org/content/12-coin-sound-effects | coin.1.ogg, coin.3.ogg, coin.9.ogg |
| coin sounds | syncopika | CC0 | https://opengameart.org/content/coin-sounds | coinsounds011015.wav（真實硬幣錄音） |
| Metal Impact Sounds | BMacZero (Brian MacIntosh) | CC0 | https://opengameart.org/content/metal-impact-sounds | clink1.wav, clink2.wav, clink3.wav, bing1.wav |
| Kenney — Impact Sounds | Kenney | CC0 | https://kenney.nl/assets/impact-sounds | impactPunch_heavy_*, impactPunch_medium_*, impactSoft_heavy_*, impactSoft_medium_*, impactMetal_heavy_*, impactPlate_heavy_*, impactBell_heavy_001, footstep_concrete_* |
| Kenney — Interface Sounds | Kenney | CC0 | https://kenney.nl/assets/interface-sounds | click_001, select_001, select_003 |
| Swishes Sound Pack | artisticdude | CC0 | https://opengameart.org/content/swishes-sound-pack | swish-3, 5, 7, 9 |
| RPG Sound Pack | artisticdude | CC0 | https://opengameart.org/content/rpg-sound-pack | battle/swing.wav, battle/swing3.wav, inventory/bubble.wav, inventory/bubble2.wav, NPC/slime/slime4.wav |
| 20 Sword Sound Effects (Attacks and Clashes) | StarNinjas | CC0 | https://opengameart.org/content/20-sword-sound-effects-attacks-and-clashes | sword_clash.1, 2, 4, 5 |
| Fantasy Weapons and Apparel SFX Library | TinySized SFX（OGA 上傳者 WolfTech） | CC0 | https://opengameart.org/content/fantasy-weapons-and-apparel-sfx-library | sword-knife-clash-01, 03 |
| Fantasy Sound Effects (Tinysized SFX) | TinySized SFX（OGA 上傳者 Jean Liu） | CC0 | https://opengameart.org/content/fantasy-sound-effects-tinysized-sfx | compressed-air-spray-01 |
| SkeletonSFXShortPack | Colodical | CC0 | https://opengameart.org/content/skeletonsfxshortpack | skeleton1sfx, skeleton2sfx |
| A Lotta Bones Sound FX | Nerdzmasterz（原作者 Pathojen） | CC-BY 3.0 | https://opengameart.org/content/a-lotta-bones-sound-fx | bonessoundfx.ogg |
| Falling Bones | spookymodem | CC-BY 3.0 | https://opengameart.org/content/falling-bones | Falling Bones.wav |

CC-BY 音效署名：

> Sound: "A Lotta Bones Sound FX" by Pathojen / Nerdzmasterz (CC-BY 3.0)
> Sound: "Falling Bones" by spookymodem (CC-BY 3.0)
> Sound effects: Kenney (kenney.nl), CC0

## 每個遊戲檔案的來源對照

| 遊戲檔案 | 來源 |
|---|---|
| `sfx/sword_swing/sword_swing_01.mp3` | OGA Swishes Sound Pack (artisticdude, CC0) / swish-3.wav |
| `sfx/sword_swing/sword_swing_02.mp3` | OGA Swishes Sound Pack (artisticdude, CC0) / swish-5.wav |
| `sfx/sword_swing/sword_swing_03.mp3` | OGA Swishes Sound Pack (artisticdude, CC0) / swish-7.wav |
| `sfx/sword_swing/sword_swing_04.mp3` | OGA Swishes Sound Pack (artisticdude, CC0) / swish-9.wav |
| `sfx/sword_swing/sword_swing_05.mp3` | OGA RPG Sound Pack (artisticdude, CC0) / swing.wav |
| `sfx/sword_swing/sword_swing_06.mp3` | OGA RPG Sound Pack (artisticdude, CC0) / swing3.wav |
| `sfx/sword_hit/sword_hit_01.mp3` | OGA 20 Sword Sound Effects - clashes (StarNinjas, CC0) / sword_clash.1.ogg |
| `sfx/sword_hit/sword_hit_02.mp3` | OGA 20 Sword Sound Effects - clashes (StarNinjas, CC0) / sword_clash.2.ogg |
| `sfx/sword_hit/sword_hit_03.mp3` | OGA 20 Sword Sound Effects - clashes (StarNinjas, CC0) / sword_clash.4.ogg |
| `sfx/sword_hit/sword_hit_04.mp3` | OGA 20 Sword Sound Effects - clashes (StarNinjas, CC0) / sword_clash.5.ogg |
| `sfx/sword_hit/sword_hit_05.mp3` | OGA Fantasy Weapons and Apparel SFX Library (TinySized / WolfTech, CC0) / sword-knife-clash-01.wav |
| `sfx/sword_hit/sword_hit_06.mp3` | OGA Fantasy Weapons and Apparel SFX Library (TinySized / WolfTech, CC0) / sword-knife-clash-03.wav |
| `sfx/heavy_hit/heavy_hit_01.mp3` | Kenney Impact Sounds (CC0) / impactPunch_heavy_000.ogg ＋ Kenney Impact Sounds (CC0) / impactMetal_heavy_001.ogg |
| `sfx/heavy_hit/heavy_hit_02.mp3` | Kenney Impact Sounds (CC0) / impactPunch_heavy_002.ogg ＋ Kenney Impact Sounds (CC0) / impactPlate_heavy_001.ogg |
| `sfx/heavy_hit/heavy_hit_03.mp3` | Kenney Impact Sounds (CC0) / impactSoft_heavy_001.ogg ＋ Kenney Impact Sounds (CC0) / impactPunch_heavy_004.ogg |
| `sfx/boss_attack/boss_attack_01.mp3` | OGA Swishes Sound Pack (artisticdude, CC0) / swish-9.wav ＋ Kenney Impact Sounds (CC0) / impactPunch_heavy_001.ogg ＋ Kenney Impact Sounds (CC0) / impactPlate_heavy_003.ogg |
| `sfx/boss_attack/boss_attack_02.mp3` | OGA Swishes Sound Pack (artisticdude, CC0) / swish-7.wav ＋ Kenney Impact Sounds (CC0) / impactSoft_heavy_003.ogg ＋ Kenney Impact Sounds (CC0) / impactMetal_heavy_003.ogg |
| `sfx/boss_attack/boss_attack_03.mp3` | OGA RPG Sound Pack (artisticdude, CC0) / swing.wav ＋ Kenney Impact Sounds (CC0) / impactPunch_heavy_003.ogg ＋ Kenney Impact Sounds (CC0) / impactPlate_heavy_004.ogg |
| `sfx/boss_summon/boss_summon_01.mp3` | Kenney Impact Sounds (CC0) / impactSoft_heavy_001.ogg ＋ impactBell_heavy_001.ogg（降音高 0.8 倍、低通 3.5 kHz） |
| `sfx/boss_summon/boss_summon_02.mp3` | Kenney Impact Sounds (CC0) / impactPunch_heavy_000.ogg ＋ impactBell_heavy_000.ogg（降音高 0.72 倍、低通 3.5 kHz） |
| `sfx/skeleton_death/skeleton_death_01.mp3` | OGA SkeletonSFXShortPack (Colodical, CC0) / skeleton1sfx_0.wav |
| `sfx/skeleton_death/skeleton_death_02.mp3` | OGA SkeletonSFXShortPack (Colodical, CC0) / skeleton2sfx_0.wav |
| `sfx/skeleton_death/skeleton_death_03.mp3` | OGA A Lotta Bones Sound FX (Nerdzmasterz / Pathojen, CC-BY 3.0) / bonessoundfx.ogg |
| `sfx/skeleton_death/skeleton_death_04.mp3` | OGA Falling Bones (spookymodem, CC-BY 3.0) / Falling Bones.wav |
| `sfx/player_hurt/player_hurt_01.mp3` | Kenney Impact Sounds (CC0) / impactPunch_medium_000.ogg |
| `sfx/player_hurt/player_hurt_02.mp3` | Kenney Impact Sounds (CC0) / impactPunch_medium_002.ogg |
| `sfx/player_hurt/player_hurt_03.mp3` | Kenney Impact Sounds (CC0) / impactSoft_medium_001.ogg |
| `sfx/footstep/footstep_01.mp3` | Kenney Impact Sounds (CC0) / footstep_concrete_000.ogg |
| `sfx/footstep/footstep_02.mp3` | Kenney Impact Sounds (CC0) / footstep_concrete_001.ogg |
| `sfx/footstep/footstep_03.mp3` | Kenney Impact Sounds (CC0) / footstep_concrete_002.ogg |
| `sfx/footstep/footstep_04.mp3` | Kenney Impact Sounds (CC0) / footstep_concrete_003.ogg |
| `sfx/footstep/footstep_05.mp3` | Kenney Impact Sounds (CC0) / footstep_concrete_004.ogg |
| `sfx/footstep/footstep_06.mp3` | Kenney RPG Audio (CC0) / footstep00.ogg |
| `sfx/ui_click/ui_click_01.mp3` | Kenney Interface Sounds (CC0) / click_001.ogg |
| `sfx/ui_click/ui_click_02.mp3` | Kenney Interface Sounds (CC0) / select_001.ogg |
| `sfx/ui_click/ui_click_03.mp3` | Kenney Interface Sounds (CC0) / select_003.ogg |
| `sfx/monster_death/monster_death_01.mp3` | Kenney Impact Sounds (CC0) / impactSoft_medium_000.ogg ＋ OGA RPG Sound Pack (artisticdude, CC0) / inventory/bubble.wav |
| `sfx/monster_death/monster_death_02.mp3` | Kenney Impact Sounds (CC0) / impactSoft_medium_002.ogg ＋ OGA RPG Sound Pack (artisticdude, CC0) / inventory/bubble2.wav |
| `sfx/monster_death/monster_death_03.mp3` | Kenney Impact Sounds (CC0) / impactSoft_heavy_000.ogg ＋ OGA RPG Sound Pack (artisticdude, CC0) / NPC/slime/slime4.wav |
| `sfx/monster_death/monster_death_04.mp3` | Kenney Impact Sounds (CC0) / impactSoft_medium_004.ogg ＋ OGA Fantasy Sound Effects Tinysized SFX (CC0) / compressed-air-spray-01.wav |
| `sfx/coin/sfx_coin_1.mp3` | OGA 12 Coin Sound Effects (StarNinjas, CC0) / coin.1.ogg — 手中真實硬幣碰撞錄音 |
| `sfx/coin/sfx_coin_2.mp3` | OGA 12 Coin Sound Effects (StarNinjas, CC0) / coin.9.ogg — 手中真實硬幣碰撞錄音 |
| `sfx/coin/sfx_coin_3.mp3` | OGA 12 Coin Sound Effects (StarNinjas, CC0) / coin.3.ogg — 手中真實硬幣碰撞錄音 |
| `sfx/coin/sfx_coin_4.mp3` | OGA coin sounds (syncopika, CC0) / coinsounds011015.wav 切片 0.18–0.73s — 真實硬幣錄音 |
| `sfx/coin/sfx_coin_5.mp3` | Kenney RPG Audio (CC0) / handleCoins.ogg — 真實硬幣撥弄錄音 |
| `sfx/coin/sfx_chest_coins.mp3` | OGA coin sounds (syncopika, CC0) / coinsounds011015.wav 切片 0.18–2.73s — 真實硬幣傾瀉錄音 |
| `sfx/trap/sfx_trap_hit_1.mp3` | OGA Metal Impact Sounds (BMacZero, CC0) / clink1.wav |
| `sfx/trap/sfx_trap_hit_2.mp3` | OGA Metal Impact Sounds (BMacZero, CC0) / clink2.wav |
| `sfx/trap/sfx_trap_break.mp3` | OGA Metal Impact Sounds (BMacZero, CC0) / clink3.wav ＋ bing1.wav |
| `sfx/trap/sfx_trap_spring.mp3` | OGA Metal Impact Sounds (BMacZero, CC0) / clink1.wav |
