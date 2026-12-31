# 45_bite-rush 소리 출처와 가공 기록

**소리는 수치로만 확인했고 사람이 듣고 고른 것이 아니다.** 길이, 피크, 음량(loudnorm), 주파수 분포, 파형 봉투만 보고 골랐다. 스피커로 재생한 적이 없다. 출시 전에 사람이 전부 들어 봐야 한다(맨 아래 "꼭 들어 볼 것" 참고).

- 만든 날: 2026-12-25
- 파일 수: 92개 (효과음 85, 효과음 루프 2, 앰비언스 루프 1, 음악 루프 4), 합계 10.4MB
- 2026-12-26 추가: `hit_metal1`, `hit_metal2`, `hit_grit1`(총알이 차·모래주머니 같은 단단한 엄폐물에 맞는 소리). 만든 스크립트는 2장 표 아래 메모 참고.
- 라이선스: 전부 CC0. CC-BY, NC 자료는 쓰지 않았다. 라이선스는 2026-12-25에 각 출처 페이지의 License 칸을 직접 읽어 확인했다(3장 표의 주소).
- 원본은 전부 사람이 녹음하거나 만든 것으로 페이지에 적혀 있다. 새로 합성한 소리는 없고, 자르기·겹치기·필터·음높이 바꾸기·포화만 했다. 고르고 가공한 작업은 스크립트로 했다.

## 1. 형식과 측정 방법

- OGG Vorbis 48kHz. 효과음은 모노 품질 5, 음악은 스테레오 품질 6, `amb_night`는 스테레오 품질 5.
- 디코드와 리샘플은 ffmpeg 8.1, 인코딩은 Homebrew에 깔려 있던 libsndfile(libvorbis)로 했다. 이 컴퓨터의 ffmpeg에 libvorbis 인코더가 없어서다(내장 vorbis 인코더는 실험용이고 스테레오만 된다). 품질 5는 VBR 0.5, 품질 6은 VBR 0.6으로 넣었다.
- 효과음은 앞 무음을 잘라 냈다. `ffmpeg silencedetect=noise=-40dB:d=0.005`로 재면 89개 모두 시작 무음이 0이다.
- 효과음 끝은 페이드했고, 페이드 끝자락에서 -60dBFS 아래로 내려간 부분은 잘라 냈다. 그래서 표의 길이가 "가공" 칸에 적은 자른 길이보다 0.01~0.3초 짧을 수 있다. `z_scream`만 길이 1.70초를 지키려고 끝자락을 남겼다.
- 효과음 피크는 -1dBFS에 맞췄다. 변형이 여러 개인 소리(`z_groan1`~`5` 등)는 변형끼리 음량(I)을 먼저 맞췄기 때문에 피크가 -1~-3dBFS로 조금씩 다르다. 발소리 `step1`~`4`만 일부러 -10dBFS 근처로 작게 했다.
- 표의 I는 `ffmpeg loudnorm`의 input_i 값(LUFS)이다. 3초보다 짧은 파일은 loudnorm이 값을 못 내므로 같은 파일을 3초 넘게 이어 붙여(`-stream_loop`) 쟀다. 그래서 짧은 소리의 I는 "쉬지 않고 연달아 틀었을 때"의 값이다. 피크는 `volumedetect`의 max_volume이다.
- 총소리는 원본이 스테레오(좌우에 따로 둔 마이크)인데 좌우 상관이 0에 가까워(-0.21~0.14) 합치면 소리가 깎인다. 그래서 왼쪽 채널만 썼다.
- "포화 N dB"는 피크를 1로 맞춘 뒤 N dB 키워 tanh로 누른 것이다. 원본 총소리는 한 발의 에너지가 몇 ms에 몰려 있어 피크만 맞추면 I가 -21~-23 LUFS로 너무 작게 나와서 넣었다.
- Godot 4.8에서 89개 모두 `AudioStreamOggVorbis`로 불러와지는 것을 스크래치 프로젝트에서 창과 소리 없이(`--headless --audio-driver Dummy`) 확인했다.
- 만든 스크립트와 측정표는 `다른 맥의 saltmarsh-r7q/_staging/audio_build_g16-zs/`에 두었다(`build.py`가 가공, `measure.py`가 측정).

## 2. 파일별 기록

| 이름 | 원본 팩 | 원본 파일 | 라이선스 | 가공 | 길이(초) | I(LUFS) | 피크(dBFS) |
|---|---|---|---|---|---|---|---|
| `pistol` | oga-free-firearm-sound-library | X_39P.wav | CC0 | Walther PPQ 9mm 가까운 마이크, 세 번째 발(10.66초) 0.42초, 포화 18dB | 0.41 | -17.9 | -1.0 |
| `smg` | oga-free-firearm-sound-library | G_31P.wav | CC0 | Carl Gustav M45 9mm 단발 테이크, 두 번째 발(3.50초) 0.24초, 포화 12dB | 0.24 | -17.4 | -1.2 |
| `shotgun` | oga-free-firearm-sound-library | O_21P.wav | CC0 | Benelli Nova 12게이지, 첫 발(0.43초) 0.48초. 원본에서 발사 뒤 0.7초 안에 펌프 소리 없음(봉투 -52dB). 포화 15dB | 0.47 | -18.1 | -1.0 |
| `rifle` | oga-free-firearm-sound-library | D_32P.wav | CC0 | AR-15 5.56, 두 번째 발(5.65초) 0.25초, 포화 12dB | 0.25 | -16.9 | -0.9 |
| `hunter` | oga-free-firearm-sound-library | W_29P.wav | CC0 | Tikka T3 .30-06 볼트액션, 첫 발(0.58초) 0.50초. 원본 에너지의 87%가 80Hz 아래(마이크에 닿은 압력파)라 45Hz 아래를 잘라 냄. 끝 180ms 페이드, 포화 12dB | 0.47 | -20.3 | -1.3 |
| `lmg` | oga-free-firearm-sound-library | C_28P.wav | CC0 | AK-47 7.62x39 단발 테이크, 두 번째 발(3.26초) 0.25초, 포화 12dB | 0.25 | -17.7 | -1.2 |
| `minigun` | oga-free-firearm-sound-library | U_14P.wav | CC0 | SKS 7.62x39, 네 번째 발(13.29초)을 0.10초로 짧게, 120Hz 아래 잘라 냄, 포화 9dB | 0.09 | -15.9 | -0.9 |
| `launcher` | oga-free-firearm-sound-library + oga-100-cc0-sfx-rubberduck | K_22P.wav + pot_01.ogg | CC0 | **대체.** 유탄 발사기 녹음이 없어 Winchester Model 12 산탄총 한 발을 9반음 낮추고 1.2kHz 아래만 남긴 것 + 냄비 두드리는 소리(pot_01)를 5반음 낮춰 겹침 | 0.48 | -16.8 | -0.9 |
| `flame` | kenney-sci-fi-sounds + oga-compressed-gas-leak-0new4y | thrusterFire_000.ogg + compressed_gas_leak_0.ogg | CC0 | **대체.** 화염방사기 녹음이 없어 thrusterFire_000(분사음) 0.30초 구간 + 가스 새는 소리(2kHz 위, -8dB)를 겹침. 이어 붙이기 좋게 앞 4ms, 뒤 100ms 페이드 | 0.30 | -16.4 | -1.1 |
| `reload` | oga-handgun-reload-zer0-sol | reload.wav | CC0 | 권총 장전 녹음에서 탄창 빼는 소리(0.095~0.30초, +6dB)와 끼우는 소리(0.545~0.90초)를 이어 붙임 | 0.51 | -20.3 | -0.9 |
| `reloaded` | oga-handgun-reload-zer0-sol | reload.wav | CC0 | 같은 녹음의 슬라이드 당기는 소리(1.015~1.42초) | 0.36 | -12.4 | -1.0 |
| `dry` | kenney-rpg-audio | metalClick.ogg | CC0 | 딸깍 부분 0.15초 | 0.13 | -23.0 | -1.2 |
| `switch` | kenney-rpg-audio | cloth2.ogg + metalLatch.ogg | CC0 | 천 스치는 소리(cloth2) 위에 걸쇠 소리(metalLatch, -6dB, 0.10초 뒤)를 겹침 | 0.29 | -18.1 | -1.0 |
| `swing1` | oga-swishes-sound-pack-artisticdude | swish-7.wav | CC0 | 전체(앞뒤 정리) | 0.12 | -16.0 | -3.1 |
| `swing2` | oga-swishes-sound-pack-artisticdude | swish-9.wav | CC0 | 전체(앞뒤 정리) | 0.14 | -14.9 | -1.1 |
| `hit_blade1` | kenney-rpg-audio | knifeSlice.ogg | CC0 | 앞 0.40초 | 0.37 | -15.8 | -2.4 |
| `hit_blade2` | kenney-rpg-audio | knifeSlice2.ogg | CC0 | 앞 0.40초 | 0.39 | -16.5 | -1.2 |
| `hit_blunt1` | kenney-impact-sounds + oga-100-cc0-sfx-rubberduck | impactPunch_heavy_000.ogg + hit_03.ogg | CC0 | impactPunch_heavy_000(저음 타격) + hit_03(중음 딱 소리, -6dB) | 0.40 | -19.4 | -1.7 |
| `hit_blunt2` | kenney-impact-sounds + oga-100-cc0-sfx-2-rubberduck | impactPunch_heavy_003.ogg + sfx100v2_hit_01.ogg | CC0 | impactPunch_heavy_003 + sfx100v2_hit_01(-6dB) | 0.37 | -19.2 | -1.1 |
| `hit_flesh1` | kenney-impact-sounds + oga-40-cc0-water-splash-slime-sfx-rubberduck | impactPunch_medium_000.ogg + slime_04.ogg | CC0 | impactPunch_medium_000 0.20초 + 질척한 소리 slime_04(-8dB) | 0.20 | -16.7 | -1.3 |
| `hit_flesh2` | kenney-impact-sounds + oga-40-cc0-water-splash-slime-sfx-rubberduck | impactPunch_medium_001.ogg + slime_09.ogg | CC0 | impactPunch_medium_001 0.20초 + slime_09(-8dB) | 0.20 | -16.5 | -1.6 |
| `hit_flesh3` | kenney-impact-sounds + oga-40-cc0-water-splash-slime-sfx-rubberduck | impactPunch_medium_003.ogg + slime_16.ogg | CC0 | impactPunch_medium_003 0.20초 + slime_16(-8dB) | 0.19 | -16.7 | -1.3 |
| `hit_metal1` | kenney-impact-sounds | impactMetal_light_001.ogg | CC0 | 앞 0.22초, 끝 60ms 페이드. 총알이 차·컨테이너 같은 금속 엄폐물에 맞는 소리 | 0.22 | -17.7 | -0.8 |
| `hit_metal2` | kenney-impact-sounds | impactMetal_light_004.ogg | CC0 | 앞 0.20초, 끝 60ms 페이드. 위의 변형 | 0.20 | -18.1 | -1.1 |
| `hit_grit1` | kenney-impact-sounds | impactGeneric_light_002.ogg | CC0 | 앞 0.13초, 끝 40ms 페이드. 총알이 모래주머니·바위에 맞는 소리 | 0.13 | -23.1 | -1.1 |
| `z_groan1` | oga-zombies-sound-pack-artisticdude | zombie-17.wav | CC0 | 전체. 1~2초 길이이고 끝까지 소리가 이어지는 것으로 고름 | 1.52 | -15.7 | -2.1 |
| `z_groan2` | oga-zombies-sound-pack-artisticdude | zombie-16.wav | CC0 | 전체. 고른 기준은 위와 같음 | 1.39 | -16.0 | -1.2 |
| `z_groan3` | oga-zombies-sound-pack-artisticdude | zombie-18.wav | CC0 | 전체. 고른 기준은 위와 같음 | 1.06 | -15.7 | -3.0 |
| `z_groan4` | oga-zombies-sound-pack-artisticdude | zombie-21.wav | CC0 | 전체. 고른 기준은 위와 같음 | 1.05 | -15.6 | -3.1 |
| `z_groan5` | oga-zomby-sfx-pack-saturn91 | 07_zombey.mp3 | CC0 | 전체. 고른 기준은 위와 같음. 사람 목소리로 낸 좀비 소리 | 1.49 | -15.5 | -3.0 |
| `z_attack1` | oga-zombies-sound-pack-artisticdude | zombie-5.wav | CC0 | 전체. 0.5초 안쪽이고 앞이 세고 금방 꺼지는 것으로 고름 | 0.46 | -15.0 | -2.8 |
| `z_attack2` | oga-zombies-sound-pack-artisticdude | zombie-13.wav | CC0 | 전체. 고른 기준은 위와 같음 | 0.52 | -15.2 | -1.1 |
| `z_attack3` | oga-zombies-sound-pack-artisticdude | zombie-11.wav | CC0 | 전체. 고른 기준은 위와 같음 | 0.48 | -15.2 | -1.9 |
| `z_die1` | oga-zombies-sound-pack-artisticdude | zombie-3.wav | CC0 | 전체. 0.5~1초이고 뒤로 갈수록 작아지는 것으로 고름 | 0.54 | -15.1 | -2.2 |
| `z_die2` | oga-zombies-sound-pack-artisticdude | zombie-22.wav | CC0 | 전체. 고른 기준은 위와 같음 | 0.61 | -15.3 | -1.5 |
| `z_die3` | oga-zombies-sound-pack-artisticdude | zombie-20.wav | CC0 | 전체. 고른 기준은 위와 같음 | 0.90 | -15.3 | -1.2 |
| `z_die4` | oga-zombies-sound-pack-artisticdude | zombie-12.wav | CC0 | 전체. 고른 기준은 위와 같음 | 0.75 | -15.0 | -2.3 |
| `z_scream` | oga-80-cc0-creature-sfx-rubberduck | scream_02.ogg | CC0 | scream_02(0.96초)를 3반음 낮추고, 음높이를 유지한 채 늘이는 ffmpeg atempo로 1.70초에 맞춤 | 1.70 | -13.8 | -0.9 |
| `z_spit` | oga-80-cc0-creature-sfx-rubberduck | spit_02.ogg | CC0 | 전체 | 0.55 | -16.9 | -1.0 |
| `z_bloat` | kenney-sci-fi-sounds + oga-40-cc0-water-splash-slime-sfx-rubberduck | explosionCrunch_000.ogg + splash_04.ogg + slime_15.ogg + splash_08.ogg | CC0 | explosionCrunch_000(저음 터짐) + splash_04(-3dB) + slime_15(-4dB) + splash_08(-8dB)를 겹침 | 0.86 | -17.1 | -1.2 |
| `z_roar` | oga-80-cc0-rpg-sfx-rubberduck + oga-80-cc0-creature-sfx-rubberduck | creature_roar_03.ogg + roar_02.ogg | CC0 | creature_roar_03 + 저음 roar_02(-6dB) | 0.82 | -15.3 | -0.9 |
| `z_boss` | oga-80-cc0-rpg-sfx-rubberduck + oga-80-cc0-creature-sfx-rubberduck | creature_roar_03.ogg + roar_02.ogg + creature_roar_01.ogg | CC0 | z_roar와 같은 겹침을 5반음 낮춤(길이 1.33배) + creature_roar_01을 4반음 낮춘 것(-4dB) | 1.08 | -16.1 | -0.9 |
| `z_wake` | oga-zombies-sound-pack-artisticdude | zombie-24.wav | CC0 | 전체 | 0.30 | -13.9 | -1.1 |
| `hurt1` | kenney-impact-sounds + oga-75-cc0-breaking-falling-hit-sfx-rubberduck | impactPunch_medium_002.ogg + bfh1_hit_06.ogg | CC0 | impactPunch_medium_002 + bfh1_hit_06(-6dB), 앞 0.30초 | 0.28 | -18.0 | -1.0 |
| `hurt2` | kenney-impact-sounds + oga-75-cc0-breaking-falling-hit-sfx-rubberduck | impactPunch_medium_004.ogg + bfh1_hit_08.ogg | CC0 | impactPunch_medium_004 + bfh1_hit_08(-6dB), 앞 0.30초 | 0.28 | -18.5 | -2.2 |
| `bitten` | oga-80-cc0-creature-sfx-rubberduck + kenney-impact-sounds + kenney-sci-fi-sounds | eat_02.ogg + impactPunch_heavy_002.ogg + lowFrequency_explosion_001.ogg | CC0 | 씹는 소리 eat_02 + impactPunch_heavy_002(강한 타격) + lowFrequency_explosion_001(낮은 울림, -5dB)을 겹쳐 포화 6dB | 0.91 | -14.5 | -0.9 |
| `rage` | kenney-sci-fi-sounds + kenney-digital-audio | lowFrequency_explosion_001.ogg + phaserUp3.ogg | CC0 | lowFrequency_explosion_001을 3반음 낮춘 낮은 임팩트 + phaserUp3를 14반음 낮춘 상승음(-6dB, 0.30초 뒤) | 1.15 | -15.9 | -0.9 |
| `heartbeat` | oga-heartbeat-sounds-bart | heartbeat_fast_0.wav | CC0 | **루프.** heartbeat_fast(두 박 1.125초)를 1.20초로 늘려 박 간격 0.60초(박 시작 0.00, 0.20, 0.60, 0.80초). 원본이 67Hz뿐이라 작은 스피커에서도 들리게 포화로 만든 배음(120Hz 위, -9dB)을 섞음. 끝이 무음이라 크로스페이드 없이 끝 8ms만 페이드 | 1.20 | -20.5 | -0.9 |
| `tick` | kenney-interface-sounds | tick_001.ogg | CC0 | 전체 | 0.02 | -22.2 | -1.3 |
| `cured` | oga-compressed-gas-leak-0new4y + kenney-interface-sounds | compressed_gas_leak_0.ogg + confirmation_002.ogg | CC0 | 가스 새는 소리 0.22초(1.5kHz 위, -6dB) 뒤에 confirmation_002(밝은 상승음, 0.12초 뒤) | 0.64 | -14.4 | -0.9 |
| `turned` | oga-jumpscare-sound-orcblood-finegold | jumpscare.wav | CC0 | 앞 1.50초, 포화 6dB, 끝 350ms 페이드 | 1.49 | -16.2 | -0.9 |
| `dodge` | kenney-rpg-audio + oga-swishes-sound-pack-artisticdude | cloth1.ogg + swish-3.wav | CC0 | cloth1(옷 스치는 소리) 0.40초 + swish-3(-6dB) | 0.40 | -20.6 | -1.2 |
| `step1` | kenney-impact-sounds | footstep_concrete_000.ogg | CC0 | 전체, 작게 | 0.10 | -34.8 | -12.1 |
| `step2` | kenney-impact-sounds | footstep_concrete_001.ogg | CC0 | 전체, 작게 | 0.10 | -34.6 | -10.5 |
| `step3` | kenney-impact-sounds | footstep_concrete_002.ogg | CC0 | 전체, 작게 | 0.11 | -34.5 | -10.2 |
| `step4` | kenney-impact-sounds | footstep_concrete_003.ogg | CC0 | 전체, 작게 | 0.11 | -34.4 | -11.1 |
| `boom` | kenney-sci-fi-sounds + oga-25-cc0-bang-firework-sfx-rubberduck | explosionCrunch_001.ogg + cannon_01.ogg + lowFrequency_explosion_001.ogg | CC0 | explosionCrunch_001 + cannon_01(폭죽 대포, -2dB) + lowFrequency_explosion_001(-6dB)을 겹쳐 포화 6dB, 1.3초에서 끝 350ms 페이드 | 1.24 | -13.1 | -0.9 |
| `boom_big` | oga-chunky-explosion-joth + oga-25-cc0-bang-firework-sfx-rubberduck + kenney-sci-fi-sounds | Chunky Explosion.mp3 + bang_09.ogg + lowFrequency_explosion_000.ogg + cannon_02.ogg | CC0 | Chunky Explosion(5.6초) + bang_09(앞머리 날카로운 터짐, -3dB) + lowFrequency_explosion_000(-3dB) + cannon_02(-6dB, 0.12초 뒤)을 겹쳐 포화 6dB, 4.5초에서 끝 1.2초 페이드 | 4.17 | -16.7 | -0.9 |
| `molotov` | oga-glass-break-tinyworlds + oga-75-cc0-breaking-falling-hit-sfx-rubberduck + kenney-sci-fi-sounds + oga-fireplace-sound-loop-pagdev | glass_breaking.wav + bfh1_glass_breaking_06.ogg + thrusterFire_002.ogg + fire.wav | CC0 | glass_breaking(유리 깨짐) + bfh1_glass_breaking_06(-4dB) 뒤로, thrusterFire_002를 빠르게 부풀었다 꺼지는 모양으로 깎은 불 붙는 소리(-5dB, 0.10초 뒤) + 벽난로 타닥 소리(-10dB) | 1.49 | -17.6 | -1.0 |
| `fire` | oga-fireplace-sound-loop-pagdev | fire.wav | CC0 | **루프.** 벽난로 녹음 2~13초 구간(모노), 100Hz 아래 잘라 내고 2kHz 위(타닥 소리)를 +6dB 보탬, 튀는 피크를 포화 10dB로 눌러 전체를 키움, 끝 1.0초를 처음과 크로스페이드 | 10.00 | -22.9 | -1.7 |
| `beeper` | oga-interface-beeps-bart | beep-15.wav | CC0 | beep-15(1044Hz)를 12반음 올려 2088Hz, 앞 0.12초 | 0.12 | -15.0 | -1.2 |
| `acid` | oga-compressed-gas-leak-0new4y + oga-30-cc0-sfx-loops-rubberduck + oga-fireplace-sound-loop-pagdev | compressed_gas_leak_0.ogg + water_boiling.ogg + fire.wav | CC0 | 가스 새는 소리(2kHz 위, -8dB) + 물 끓는 루프를 5반음 올린 것(-2dB) + 벽난로 타닥 소리(2kHz 위, -4dB)을 겹침, 끝 350ms 페이드 | 1.00 | -16.2 | -1.0 |
| `barrel` | oga-100-cc0-sfx-rubberduck + kenney-impact-sounds + kenney-sci-fi-sounds + oga-75-cc0-breaking-falling-hit-sfx-rubberduck | metal_08.ogg + impactMetal_heavy_001.ogg + explosionCrunch_002.ogg + bfh1_metal_falling_01.ogg | CC0 | metal_08(큰 금속 타격) + impactMetal_heavy_001(-3dB) + explosionCrunch_002(-2dB) + bfh1_metal_falling_01(금속 구르는 소리, -8dB, 0.15초 뒤), 포화 6dB | 1.16 | -14.4 | -1.1 |
| `crate` | oga-75-cc0-breaking-falling-hit-sfx-rubberduck + kenney-impact-sounds + oga-100-cc0-sfx-2-rubberduck | bfh1_wood_breaking_03.ogg + impactWood_heavy_000.ogg + sfx100v2_wood_03.ogg + bfh1_wood_falling_02.ogg | CC0 | bfh1_wood_breaking_03 + impactWood_heavy_000(-2dB) + sfx100v2_wood_03(-3dB, 0.04초 뒤) + bfh1_wood_falling_02(-6dB, 0.18초 뒤) | 0.53 | -18.0 | -0.9 |
| `charge_warn` | oga-80-cc0-creature-sfx-rubberduck | roar_02.ogg + grunt_01.ogg | CC0 | roar_02(저음 포효) + grunt_01(-3dB)을 겹침, 0.8초에서 끝 200ms 페이드 | 0.71 | -16.2 | -1.3 |
| `alarm` | oga-zombie-moans-darsycho | darsycho__zombie-moans_0.ogg | CC0 | 신음 모음(15.8초)에서 네 구간(0.29, 3.70, 6.68, 11.69초부터 2초씩)을 어긋나게 겹치고, 1.5kHz 위를 깎고, 메아리 탭 5개(37~173ms)를 더해 멀리서 들리게 함. 2.0초에서 끝 450ms 페이드 | 1.97 | -17.8 | -1.1 |
| `pickup` | oga-80-cc0-rpg-sfx-rubberduck | item_misc_01.ogg | CC0 | 전체 | 0.33 | -21.8 | -1.1 |
| `medkit` | kenney-rpg-audio + kenney-interface-sounds | clothBelt.ogg + confirmation_004.ogg | CC0 | clothBelt(가방 여는 소리) 0.35초(-3dB) + confirmation_004(-4dB, 0.15초 뒤) | 0.62 | -12.6 | -1.3 |
| `antidote` | kenney-impact-sounds + kenney-interface-sounds | impactGlass_light_001.ogg + confirmation_003.ogg | CC0 | impactGlass_light_001(유리병 부딪는 소리) + confirmation_003(-3dB, 0.10초 뒤) | 0.41 | -15.0 | -0.9 |
| `supply` | kenney-interface-sounds | select_001.ogg | CC0 | 전체 | 0.04 | -16.7 | -0.9 |
| `power` | oga-handgun-reload-zer0-sol + kenney-impact-sounds | reload.wav + impactMetal_heavy_000.ogg | CC0 | 권총 장전 녹음의 탄창 끼우는 소리와 슬라이드 소리를 5반음 낮춰 이어 붙임 + impactMetal_heavy_000(-8dB) | 0.80 | -14.8 | -0.9 |
| `rescue` | kenney-music-jingles | jingles_PIZZI10.ogg | CC0 | 전체. 피치카토 징글 가운데 음이 올라가는 것으로 고름 | 0.75 | -12.2 | -1.1 |
| `combo1` | kenney-interface-sounds | confirmation_001.ogg | CC0 | 원음 그대로 | 0.28 | -11.8 | -1.1 |
| `combo2` | kenney-interface-sounds | confirmation_001.ogg | CC0 | 2반음 올림 | 0.25 | -12.2 | -0.9 |
| `combo3` | kenney-interface-sounds | confirmation_001.ogg | CC0 | 4반음 올림 | 0.23 | -11.8 | -1.4 |
| `combo4` | kenney-interface-sounds | confirmation_001.ogg | CC0 | 5반음 올림 | 0.21 | -12.4 | -1.5 |
| `combo5` | kenney-interface-sounds | confirmation_001.ogg | CC0 | 7반음 올림 | 0.19 | -12.2 | -1.2 |
| `ui_hover` | kenney-ui-audio | rollover2.ogg | CC0 | 전체 | 0.03 | -17.9 | -1.0 |
| `ui_click` | kenney-ui-audio | click1.ogg | CC0 | 전체 | 0.09 | -23.3 | -1.2 |
| `ui_back` | kenney-interface-sounds | back_001.ogg | CC0 | 전체 | 0.06 | -21.9 | -1.0 |
| `ui_buy` | oga-80-cc0-rpg-sfx-rubberduck | item_coins_01.ogg | CC0 | 전체(동전 소리) | 0.33 | -23.4 | -1.0 |
| `ui_deny` | kenney-interface-sounds | error_004.ogg | CC0 | 전체 | 0.10 | -16.8 | -1.2 |
| `perk` | kenney-music-jingles | jingles_PIZZI02.ogg | CC0 | 전체. 음이 올라가는 피치카토 징글로 고름 | 0.92 | -12.3 | -1.1 |
| `banner` | kenney-interface-sounds | bong_001.ogg + maximize_006.ogg | CC0 | bong_001(낮은 울림) + maximize_006(올라가는 음, -3dB) | 0.37 | -17.2 | -0.9 |
| `step_done` | kenney-music-jingles | jingles_PIZZI15.ogg | CC0 | 전체 | 0.77 | -13.0 | -1.1 |
| `win` | oga-win-jingle-fupi | winfretless.ogg | CC0 | 소리 나는 부분 2.3초(프렛리스 베이스로 연주한 승리 징글), 끝 250ms 페이드 | 2.17 | -14.8 | -1.0 |
| `lose` | oga-game-over-kistol | Game Over.ogg | CC0 | 15초 곡의 앞 2.9초, 끝 800ms 페이드 | 2.88 | -14.9 | -1.1 |
| `amb_night` | oga-wind1-rustltd + oga-30-cc0-sfx-loops-rubberduck | wind1.wav + wind3.wav + ambient_01.ogg | CC0 | **루프(스테레오).** 합성 바람 wind1(왼쪽 위주)과 wind3(오른쪽 위주) 26초 + 낮은 드론 ambient_01을 이어 깐 것(-10dB). 끝 2.0초를 처음과 크로스페이드. -28 LUFS로 맞춤 | 24.00 | -28.1 | -14.5 |
| `mus_menu` | oga-emptycity-yd | EmptyCity.ogg | CC0 | **루프(스테레오).** 전체. 작가가 루프용으로 만든 곡이고 끝이 무음으로 잦아들어 길이를 그대로 둠(소리 나기 전 앞 4ms만 자름), 양 끝 2ms 페이드. -22 LUFS로 맞춤 | 100.00 | -22.0 | -4.8 |
| `mus_fight` | oga-the-rush-tebruno99 | The Rush_2.mp3 | CC0 | **루프(스테레오).** 전체에서 MP3 앞뒤 채움 무음(24ms, 29ms)만 잘라 냄. 박자를 지키려고 크로스페이드 없이 양 끝 3ms만 페이드. -19 LUFS로 맞춤. 원본이 MP3 | 139.65 | -19.0 | -4.0 |
| `mus_safe` | oga-town-in-ruins-loop-haeldb | n3535n5n335n35nj.ogg | CC0 (페이지에 OGA-BY 3.0과 CC0 둘 다 표기, CC0로 씀) | **루프(스테레오).** 전체. 원본이 이음매 없는 루프(첫 표본과 끝 표본 값이 같음)라 길이를 그대로 두고 양 끝 2ms만 페이드. -22 LUFS로 맞춤 | 48.88 | -22.1 | -9.1 |
| `mus_end` | oga-new-sunrise-nene | new_sunrise_V2_0.wav | CC0 | **루프(스테레오).** 앞 무음 3.8초와 뒤 무음을 잘라 내고(122.7초), 끝 4.0초(잦아드는 꼬리)를 처음과 크로스페이드. -20 LUFS로 맞춤 | 118.70 | -19.8 | -5.9 |

`hit_metal1`, `hit_metal2`, `hit_grit1`(2026-12-26)은 `build.py`가 아니라 같은 `alib.py`(ffmpeg 디코드, libsndfile 인코드)를 부르는 일회용 스크립트로 만들었다. 가공은 앞 무음 자르기(-40dB 기준), 길이 자르기, 끝 페이드, 피크 -1dBFS 맞춤뿐이다. 측정은 1장과 같은 방법(ffprobe, volumedetect, loudnorm 3초 이어 붙이기)으로 했다.

### 루프 이음매 수치

끝 표본과 첫 표본의 차이를, 그 파일 안에서 이웃한 표본끼리의 차이(상위 0.1%)와 비교했다. 이음매 차이가 더 작으면 튀지 않는다.

| 이름 | 이음매 차이 | 이웃 표본 차이(상위 0.1%) | 만든 방법 |
|---|---|---|---|
| `heartbeat` | 0.0002 | 0.0123 | 끝이 무음. 크로스페이드 없음 |
| `fire` | 0.0209 | 0.4201 | 끝 1.0초 크로스페이드 |
| `amb_night` | 0.0017 | 0.0128 | 끝 2.0초 크로스페이드 |
| `mus_menu` | 0.0000 | 0.0194 | 원본 루프 그대로 |
| `mus_fight` | 0.0012 | 0.0721 | 크로스페이드 없음. 곡 끝에서 처음으로 넘어감 |
| `mus_safe` | 0.0011 | 0.0249 | 원본 루프 그대로 |
| `mus_end` | 0.0025 | 0.0995 | 끝 4.0초 크로스페이드 |

음악 넷 가운데 끝과 처음을 크로스페이드한 것은 `mus_end` 하나다. `mus_menu`와 `mus_safe`는 작가가 루프로 만든 곡이라 손대면 오히려 어긋나고, `mus_fight`는 박자가 있는 곡이라 크로스페이드로 길이를 줄이면 박이 밀린다(박자를 약 146bpm으로 추정하면 길이가 약 340박, 4박자로 85마디쯤이다. 추정값이다).

## 3. 원본 팩과 출처

원본 묶음은 게임 저장소에 넣지 않았다. `다른 맥의 saltmarsh-r7q/_staging/assets/<팩 폴더>/`에 있다. 원장은 `ideas/resources/README.md` 2장이다.

| 팩 폴더 | 출처 주소(라이선스를 확인한 페이지) | 올린 사람 | 라이선스 |
|---|---|---|---|
| oga-free-firearm-sound-library | https://opengameart.org/content/the-free-firearm-sound-library | bart (제작 Still North Media) | CC0 |
| oga-zombies-sound-pack-artisticdude | https://opengameart.org/content/zombies-sound-pack | artisticdude | CC0 |
| oga-zomby-sfx-pack-saturn91 | https://opengameart.org/content/zomby-sfx-pack | saturn91 | CC0 |
| oga-zombie-moans-darsycho | https://opengameart.org/content/zombie-moans | Darsycho | CC0 |
| kenney-impact-sounds | https://kenney.nl/assets/impact-sounds | Kenney | CC0 |
| kenney-interface-sounds | https://kenney.nl/assets/interface-sounds | Kenney | CC0 |
| kenney-ui-audio | https://kenney.nl/assets/ui-audio | Kenney | CC0 |
| kenney-rpg-audio | https://kenney.nl/assets/rpg-audio | Kenney | CC0 |
| kenney-music-jingles | https://kenney.nl/assets/music-jingles | Kenney | CC0 |
| kenney-sci-fi-sounds | https://kenney.nl/assets/sci-fi-sounds | Kenney | CC0 |
| kenney-digital-audio | https://kenney.nl/assets/digital-audio | Kenney | CC0 |
| oga-100-cc0-sfx-rubberduck | https://opengameart.org/content/100-cc0-sfx | rubberduck | CC0 |
| oga-100-cc0-sfx-2-rubberduck | https://opengameart.org/content/100-cc0-sfx-2 | rubberduck | CC0 |
| oga-25-cc0-bang-firework-sfx-rubberduck | https://opengameart.org/content/25-cc0-bang-firework-sfx | rubberduck | CC0 |
| oga-30-cc0-sfx-loops-rubberduck | https://opengameart.org/content/30-cc0-sfx-loops | rubberduck | CC0 |
| oga-40-cc0-water-splash-slime-sfx-rubberduck | https://opengameart.org/content/40-cc0-water-splash-slime-sfx | rubberduck | CC0 |
| oga-75-cc0-breaking-falling-hit-sfx-rubberduck | https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx | rubberduck | CC0 |
| oga-80-cc0-creature-sfx-rubberduck | https://opengameart.org/content/80-cc0-creature-sfx | rubberduck | CC0 |
| oga-80-cc0-rpg-sfx-rubberduck | https://opengameart.org/content/80-cc0-rpg-sfx | rubberduck | CC0 |
| oga-chunky-explosion-joth | https://opengameart.org/content/chunky-explosion | Joth | CC0 |
| oga-compressed-gas-leak-0new4y | https://opengameart.org/content/compressed-gas-leak-sfx | 0new4y | CC0 |
| oga-glass-break-tinyworlds | https://opengameart.org/content/glass-break | TinyWorlds (제작 Till Behrend, 허락 받아 올림) | CC0 |
| oga-handgun-reload-zer0-sol | https://opengameart.org/content/handgun-reload-sound-effect | zer0_sol | CC0 |
| oga-heartbeat-sounds-bart | https://opengameart.org/content/heartbeat-sounds | bart | CC0 |
| oga-fireplace-sound-loop-pagdev | https://opengameart.org/content/fireplace-sound-loop | PagDev | CC0 |
| oga-interface-beeps-bart | https://opengameart.org/content/interface-beeps | bart | CC0 |
| oga-jumpscare-sound-orcblood-finegold | https://opengameart.org/content/jumpscare-sound | Orcblood Finegold | CC0 |
| oga-swishes-sound-pack-artisticdude | https://opengameart.org/content/swishes-sound-pack | artisticdude | CC0 |
| oga-wind1-rustltd | https://opengameart.org/content/wind1 | Luke.RUSTLTD | CC0 |
| oga-win-jingle-fupi | https://opengameart.org/content/win-jingle | Fupi | CC0 |
| oga-game-over-kistol | https://opengameart.org/content/game-over | Kistol | CC0 |
| oga-emptycity-yd | https://opengameart.org/content/emptycity-background-music | yd | CC0 |
| oga-the-rush-tebruno99 | https://opengameart.org/content/the-rush | tebruno99 | CC0 |
| oga-town-in-ruins-loop-haeldb | https://opengameart.org/content/town-in-ruins-loop | HaelDB | OGA-BY 3.0과 CC0 이중 표기. CC0로 씀 |
| oga-new-sunrise-nene | https://opengameart.org/content/new-sunrise | nene | CC0 |

Kenney 묶음은 동봉된 `License.txt`도 CC0다. 위 표의 OpenGameArt 묶음 안에는 라이선스 문서가 따로 들어 있지 않았다(페이지 표기가 유일한 근거다).

받았지만 쓰지 않은 팩(전부 CC0, 스테이징에만 있음): oga-bio-hazard-centurion-of-war, oga-fast-fight-looped-xcvg(둘 다 전투 음악 대안), oga-gun-reload-sound-effects-bmaczero, oga-equipment-clicks-ii-lfa, oga-equipment-clicks-iii-lfa, oga-fire-crackling-antumdeluge, oga-horror-sfx-tinyworlds, oga-excited-horror-sound-remaxim, oga-muffled-distant-explosion-nenadsimic, oga-beep-tone-qubodup, oga-zombie-noises-and-moans-ianzazz. oga-gunshot-sounds-tabasco는 라이선스 표기가 엇갈려 쓰지 않았다.

## 4. 재생기(`view/sfx.gd`)와 맞추기

- `play("이름")`은 `res://audio/이름.wav`를 먼저 찾고 없으면 `res://audio/이름.ogg`를 찾는다. 여기 파일은 전부 `.ogg`다.
- 변형은 `이름1.ogg`, `이름2.ogg`처럼 번호를 붙였다. 고르는 것은 호출하는 쪽이 한다.
- `music("이름")`은 `music_이름.ogg`를 찾는다. 여기 음악 파일 이름은 `mus_menu.ogg`처럼 `mus_`로 시작하므로 지금 코드로는 `music("menu")`가 아무 소리도 내지 않는다. `sfx.gd`의 접두어를 `mus_`로 바꾸거나 파일 이름을 `music_`으로 바꿔야 한다.
- `heartbeat`, `fire`, `amb_night`는 `loop("이름", true)`로 튼다. 루프 표시는 재생기가 실행 중에 켠다.
- `amb_night`를 `loop()`로 틀면 "SFX" 버스로 나간다.
- `MIN_GAP`은 `play()`에 넘긴 이름 그대로를 열쇠로 쓴다. 그래서 `z_groan1`과 `z_groan2`는 간격을 따로 센다.

## 5. 빠진 것

못 구해서 비워 둔 이름은 없다. 아래는 맞는 녹음이 없어 다른 소리를 가공해 대신 넣은 것이다.

| 이름 | 없는 것 | 대신 넣은 것 |
|---|---|---|
| `launcher` | 유탄 발사기 발사음 | 산탄총 한 발을 9반음 낮추고 고음을 깎은 것 + 냄비 소리 |
| `flame` | 화염방사기 분사음 | 로켓 분사음(Kenney thrusterFire) + 가스 새는 소리 |
| `minigun` | 미니건 녹음 | SKS 소총 한 발을 0.10초로 자른 것 |
| `lmg` | 기관총 녹음 | AK-47 단발 |
| `z_scream` | 1.7초짜리 좀비 비명 | 0.96초 괴물 비명을 늘인 것 |
| `z_bloat` | 부푼 좀비가 터지는 소리 | 폭발음 + 물 튀는 소리 + 점액 소리를 겹친 것 |
| `z_boss` | 따로 녹음된 보스 포효 | `z_roar`를 5반음 낮춘 것 |
| `alarm` | 좀비 떼 소리 | 신음 한 파일의 네 구간을 겹치고 멀리서 들리게 한 것 |
| `acid` | 산이 지글거리는 소리 | 가스 새는 소리 + 물 끓는 소리 + 불 타닥 소리 |
| `molotov` | 화염병 녹음 | 유리 깨짐 + 분사음을 깎아 만든 불 붙는 소리 |
| `barrel` | 드럼통 폭발 | 금속 타격 + 폭발음 + 금속 구르는 소리 |
| `bitten`, `rage`, `cured`, `medkit`, `antidote`, `power`, `banner`, `switch`, `dodge` | 그 장면에 맞춘 소리 | 표에 적은 대로 두세 소리를 겹친 것 |
| `combo1`~`5` | 단계별 스팅 5개 | 확인음 하나를 0, 2, 4, 5, 7반음 올린 것 |
| `lose` | 2~3초 실패 스팅 | 15초 곡의 앞 2.9초를 잘라 페이드한 것 |
| `amb_night` | 밤거리의 먼 소음 녹음 | 합성 바람 + 낮은 드론. "먼 소음"은 드론뿐이다 |

## 6. 꼭 들어 볼 것

귀로 확인하지 않아서 틀렸을 가능성이 큰 순서다.

1. `mus_fight`: 타격 밀도(초당 5회)와 박자(약 146bpm), 저음 비중만 보고 골랐다. 작가 설명이 "fun little tune"이라 분위기가 밝을 수 있다. 원본이 MP3다. 곡 끝에서 처음으로 넘어가는 자리가 자연스러운지도 들어 봐야 한다. 대안은 스테이징의 Bio-Hazard(좀비 게임용으로 만든 곡, 약 100bpm)와 Fast fight(154bpm, 24.8초).
2. `mus_end`: 조용히 시작해 끝에서 가장 커지는 곡이다. 루프가 돌 때 큰 끝에서 조용한 처음으로 넘어간다.
3. `mus_menu`, `mus_safe`: 제목과 설명, 음량 수치만 보고 골랐다.
4. `z_scream`: 늘이는 과정에서 떨리는 소리가 날 수 있다.
5. `launcher`, `flame`: 대체로 만든 것이라 총이나 화염방사기처럼 안 들릴 수 있다. `flame`은 이어 붙였을 때도 확인.
6. 총소리 전부(`pistol`, `smg`, `shotgun`, `rifle`, `hunter`, `lmg`, `minigun`): 포화를 9~18dB 걸었다. 찌그러진 느낌이 나는지, 서로 구분되는지 확인. `hunter`는 저음이 많다.
7. `z_die1`~`4`, `z_attack1`~`3`, `z_wake`: 같은 팩의 24개 가운데 길이와 "뒤로 갈수록 작아지는지"만 보고 나눴다. 죽는 소리가 공격 소리처럼 들릴 수 있다.
8. `win`, `lose`, `rescue`, `perk`, `step_done`: 밝은지 어두운지는 음높이가 올라가는지만 보고 골랐다. `win`은 프렛리스 베이스 음색이라 가벼울 수 있고, `lose`는 곡 중간에서 잘려 어색할 수 있다.
9. `alarm`, `z_bloat`, `acid`, `molotov`, `barrel`, `bitten`, `rage`, `cured`: 여러 소리를 겹친 것이라 겹친 비율이 어색할 수 있다.
10. `heartbeat`: 배음을 섞어서 심장 소리보다 둔탁한 북소리처럼 들릴 수 있다.
11. `beeper`: 2088Hz 순음에 가깝다. 귀에 거슬리는지 확인.
12. `z_groan5`: 다른 넷과 녹음한 사람이 달라 목소리가 튈 수 있다.
13. `fire`, `amb_night`: 10초, 24초마다 되풀이되는 것이 티 나는지 확인.
14. `hit_metal1`, `hit_metal2`, `hit_grit1`: 총을 빠르게 쏠 때 연달아 나도 거슬리지 않는지, 총소리에 묻히지 않는지 확인. `hit_grit1`은 원본이 범용 타격음이라 모래나 돌처럼 안 들릴 수 있다.
