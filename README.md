# Engmon 🥚🦊
영어로 배우는 몬스터 키우기 (5~7세). 단어를 소리 내어 읽고, 알을 부화시키고, 진화시키고, 미로를 탈출하고, 볼을 던져 잡아요.

- 플레이: https://yklee127sozero-boop.github.io/mongle-pet-game/
- 이펙트/애니메이션 데모: /demo/
- 음성 인식은 https(GitHub Pages)에서만 동작해요.
- 몬스터 PNG 규칙: `assets/monsters/{line}_s{1-4}.png`

## 애니메이션 넣는 법
1. GPT가 준 6컷 시트를 `{계열}_s{단계}.png`로 저장 (예 `fire1_s1.png`)
2. `python3 tools/slice_frames.py fire1_s1.png` → `assets/frames/`, `assets/monsters/`에 자동 생성
3. 게임이 프레임을 감지해서 대기(깜빡임)·공격·피격 애니메이션을 자동 재생해요.

## 월드 그림 넣는 법
`python3 tools/slice_world.py world_fire.png world_common.png hero_boy.png ...` (요청 목록의 파일명 그대로)
→ `assets/world/`에 자동 생성. 그림이 없는 칸은 이모지로 대신 보여요.
