---
version: alpha
name: Doogoon (두근) Design System
description: 두근 PWA(gh-pages 라이브본)의 실제 디자인 토큰을 그대로 문서화한 시스템. 크림 페이퍼 바탕, 딥그린 액션, 테라코타 포인트, Jua 디스플레이 + Pretendard 본문, 그리고 색·모양·문구를 3중으로 쓰는 4단계 신호 표시로 구성된다. 출처는 styles.css `:root`(2026-12-11 확인).

colors:
  # 표면
  paper: "#FAF5EA"        # 기본 배경(크림 페이퍼)
  paper2: "#F2E9D9"       # 한 단계 들어간 면(입력 트랙·칩 배경)
  card: "#FFFDF7"         # 카드
  line: "#E6D8C2"         # 테두리
  line2: "#F1E7D6"        # 내부 구분선
  # 글자
  ink: "#1B3A31"          # 제목·본문(딥그린 블랙)
  ink2: "#4F6259"         # 보조 본문
  ink3: "#8B9A90"         # 캡션·비활성
  # 액션
  deep: "#173A2E"         # 주 액션(버튼 채움·탭 활성)
  deep2: "#21503F"        # 그라디언트 보조
  deep-ink: "#FAF1E0"     # 어두운 면 위 글자
  accent: "#C2543C"       # 테라코타 포인트(브랜드·알림 점)
  accent-bg: "#FBEAE3"
  # 신호 4단계
  red: "#A82C20"
  red-bg: "#FBE2DD"
  orange: "#AD5228"
  orange-bg: "#FBE8DA"
  amber: "#8A6212"
  amber-bg: "#F8EFD5"
  green: "#2E6B54"
  green-bg: "#E6F0E8"
  # 보조
  gold: "#B8871F"
  gold-bg: "#FAEFD3"
  sky: "#2C5F7C"
  sky-bg: "#E4EFF5"

typography:
  display:
    fontFamily: Jua, Pretendard, system-ui, sans-serif
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  heading:
    fontFamily: Jua, Pretendard, system-ui, sans-serif
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0
  body:
    fontFamily: Pretendard, -apple-system, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-sm:
    fontFamily: Pretendard, -apple-system, system-ui, sans-serif
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  caption:
    fontFamily: Pretendard, -apple-system, system-ui, sans-serif
    fontSize: 11.5px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  number:
    fontFamily: JetBrains Mono, Pretendard, ui-monospace, monospace
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: 0
    fontFeature: "tnum"
  button:
    fontFamily: Pretendard, -apple-system, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0
  tab:
    fontFamily: Pretendard, -apple-system, system-ui, sans-serif
    fontSize: 10px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0

rounded:
  none: 0px
  sm: 10px
  md: 12px
  lg: 13px
  xl: 18px
  xxl: 24px
  full: 999px

spacing:
  xxs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  xxl: 28px

elevation:
  shadow: "0 1px 2px rgba(70,45,20,.05), 0 14px 28px -20px rgba(70,45,20,.5)"
  shadow-lift: "0 2px 6px rgba(70,45,20,.08), 0 22px 40px -24px rgba(70,45,20,.55)"

components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    maxWidth: 560px

  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
    shadow: "{elevation.shadow}"

  hero:
    background: "linear-gradient(150deg, #173A2E 0%, #21503F 62%, #2A5B45 100%)"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xl}"

  button-primary:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.deep-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    paddingY: 12px
    paddingX: 16px

  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "#FFF7F1"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"

  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"

  button-done:
    backgroundColor: "{colors.green-bg}"
    textColor: "{colors.green}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"

  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink2}"
    borderColor: "{colors.line}"
    rounded: "{rounded.full}"
    paddingY: 6px
    paddingX: 12px

  chip-active:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.full}"

  pill-green:
    backgroundColor: "{colors.green-bg}"
    textColor: "{colors.green}"
    rounded: "{rounded.full}"

  pill-amber:
    backgroundColor: "{colors.amber-bg}"
    textColor: "{colors.amber}"
    rounded: "{rounded.full}"

  pill-orange:
    backgroundColor: "{colors.orange-bg}"
    textColor: "{colors.orange}"
    rounded: "{rounded.full}"

  pill-red:
    backgroundColor: "{colors.red-bg}"
    textColor: "{colors.red}"
    rounded: "{rounded.full}"

  text-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    rounded: "11px"
    paddingY: 10px
    paddingX: 12px
    fontFeature: "tnum"

  gauge:
    height: 7px
    trackColor: "{colors.paper2}"
    bandColor: "color-mix(in srgb, {colors.green} 26%, transparent)"
    pinColor: "{colors.ink}"
    pinColorHigh: "{colors.red}"
    pinColorLow: "{colors.sky}"

  checklist-item:
    borderColor: "{colors.line2}"
    paddingY: 11px
    boxSize: 24px

  tab-bar:
    backgroundColor: "color-mix(in srgb, {colors.paper} 94%, transparent)"
    borderColor: "{colors.line}"
    columns: 6
    iconSize: 21px

  sheet:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xxl}"
    maxHeight: "88vh"
    maxWidth: 560px
---

## Overview

두근은 **진료실에서 같이 보는 화면**이다. 보호자가 휴대폰을 꺼내 원장님께 "이 수치가 이렇게 나왔는데요"라고 보여 주는 순간을 기준으로 정한다. 그래서 화면은 화려함보다 **읽히는 순서**가 중요하다: ① 지금 어떤 상태인지 ② 왜 그렇게 보이는지 ③ 병원에서 무엇을 물어볼지.

표면은 흰색이 아니라 크림 페이퍼(`{colors.paper}`)다. 의료 화면 특유의 차갑고 파란 느낌을 피하고, 종이 검사지와 같은 온도를 유지한다. 카드는 `{colors.card}`로 살짝 밝게 떠 있고, `{colors.line}` 1px 테두리와 아주 옅은 그림자로 구분한다.

액션 색은 **딥그린 하나**다(`{colors.deep}`). 테라코타(`{colors.accent}`)는 브랜드 표식과 알림 점에만 쓰고, 신호 4단계(빨강·주황·호박·초록)는 상태를 말할 때만 쓴다. 여기에 색이 섞이면 "빨강 = 위험" 규칙이 흐려진다.

이 문서는 **이미 배포된 PWA의 실제 토큰**을 기록한 것이다. 새 화면은 여기 있는 값으로만 만들고, 값을 바꾸려면 이 문서를 먼저 고친다.

## Colors

### 표면과 글자
- `paper` 위에 `card`. 카드 안의 입력 트랙·칩 배경은 `paper2`로 한 단계 들어간다.
- 제목·본문 `ink`, 보조 설명 `ink2`, 캡션·비활성 `ink3`. 순검정(#000)은 쓰지 않는다.
- 구분은 `line`(테두리)과 `line2`(카드 내부 행 사이) 두 단계만 쓴다.

### 액션
- `deep`은 주 버튼·활성 탭·토스트 배경. 한 화면에 주 버튼은 하나.
- `accent`(테라코타)는 상단 브랜드 표식, 탭 알림 점, 강조 숫자에만. 큰 면적으로 쓰지 않는다.
- 파괴적 동작(기록 삭제)은 `red` 텍스트 + 확인 시트. 빨간 채움 버튼은 만들지 않는다.
- 보조 정보 링크·검사 질문은 `sky`.

### 신호 4단계

| 단계 | 토큰 | 의미 | 반드시 함께 쓰는 것 |
|---|---|---|---|
| 빨강 | `red` / `red-bg` | 지금 병원에 연락해야 할 위험징후가 확인됨 | 팔각형 아이콘 + "지금 연락" |
| 주황 | `orange` / `orange-bg` | 오늘 안에 확인이 필요함 | 삼각형 아이콘 + "오늘 확인" |
| 호박 | `amber` / `amber-bg` | 지켜보며 기록할 항목 | 눈 아이콘 + "기록하며 지켜보기" |
| 초록 | `green` / `green-bg` | **응급 위험징후가 확인되지 않음** | 원형 체크 아이콘 + "안전을 보장하지 않습니다" |

**초록은 정상이 아니다.** 초록 배지·카드 아래에는 항상 "응급 위험징후가 확인되지 않음 · 안전을 보장하지 않습니다"가 따라붙는다. 이 문장은 생략할 수 없다. 색만 바꾸고 문구를 빼는 변경은 리뷰에서 CRITICAL이다.

## Typography

- 디스플레이·카드 제목은 Jua(`{typography.display}`, `{typography.heading}`), 본문은 Pretendard.
- 수치는 JetBrains Mono(`{typography.number}`) + `tnum`으로 자리수가 흔들리지 않게 한다.
- 위계는 3단이면 충분하다: 22px 결론 → 15px 항목 제목 → 14px 본문.
- 해설은 한 문장 45자 이내. 두 문장이 필요하면 문단을 나눈다.
- 영어 전환 시에도 같은 토큰을 쓴다. 문장이 길어지면 줄바꿈이 아니라 **문장을 줄인다**.

## Layout

- 컨테이너 최대 560px, 720px 이상에서 720px·2열(`.wide-2`).
- 좌우 여백 16px. 카드 사이 10px, 카드 안 16px.
- 하단 탭 6개 고정, `env(safe-area-inset-bottom)` 확보. 탭 아이콘 21px, 라벨 10px.
- 하단 시트는 최대 560px, 88vh, 상단 모서리 24px.
- 스크롤은 세로만. 가로 스크롤이 생기면 그 화면은 실패다(예외: `.chips` 가로 스크롤 칩 줄).

## Elevation & Depth

- 기본은 `elevation.shadow`, 떠 있는 면(hero·시트)은 `elevation.shadow-lift`.
- 눌림은 `transform: scale(.985)` + 색 변화. 크기·위치를 흔들지 않는다.
- 다크 모드도 같은 위계를 유지한다. 그림자 대신 테두리와 표면 밝기 차이를 키운다.

## Shapes

- 카드 18px, 버튼 13px, 입력 11px, 칩·배지 999px, hero·시트 24px.
- 아이콘은 선 아이콘 21~24px, `stroke-width` 1.7. 신호 아이콘은 **모양으로도 구분**된다(팔각형·삼각형·눈·원).
- 검사 게이지는 높이 7px, 참고범위 밴드는 `green` 26% 투명도, 현재값 핀은 3px. 범위 위는 `red`, 아래는 `sky` 핀.

## Components

### lab row (검사 수치)
`항목명(Jua) + 한글명(caption)` → 입력값(mono, 104px) + 단위 → 오른쪽에 검사지 인쇄 참고범위. 아래 게이지, 그 아래 해설 한 줄, 필요하면 "원장님께 물어볼 것"(sky).
참고범위는 **검사지에 인쇄된 값**을 넣는 자리다. 앱이 만든 기준을 기본값으로 넣지 않는다.

### checklist
행 높이 11px 패딩, 24px 사각 체크(모서리 8px). 체크 시 `green` 채움 + 취소선 + 글자 흐림. 질문 항목에는 물어본 표시를 남긴다.

### 신호 배지 (pill)
`pill.g/a/o/r/n/b`. 텍스트는 11px 700, 대문자 없음(한글). 배지에는 단계 이름 + 아이콘이 함께 간다.

### 진료비 행
항목 / 중간값 / 범위 + 출처 캡션(2025 농림축산식품부 조사). 공시되지 않은 항목(수혈·수술)은 금액 대신 "견적 체크리스트" 버튼.

### 백업
설정 하단에 "기록 내보내기(JSON)" / "불러오기". 결과는 토스트만 쓰지 말고 **카드로 남긴다**(성공·실패 모두 사라지지 않게).

## Do's and Don'ts

### Do
- 상태를 색 + 아이콘 + 문구로 3중 표시한다
- 숫자를 먼저, 해설을 다음에
- 초록 배지·카드에 "안전 보장 아님" 문장을 붙인다
- 터치 타깃 44×44px 이상(체크박스는 시각 24px + 주변 패딩으로 확보)
- 다크 모드에서도 신호 4단계의 의미가 유지되는지 대비를 확인한다
- 문구는 보호자가 원장님께 그대로 읽어 줄 수 있는 말로 쓴다

### Don't
- 색만으로 상태를 말하지 않는다
- 빨간 채움 버튼으로 저장·확인을 만들지 않는다(빨강은 위험 전용)
- 기존 토큰 밖의 새 색을 즉석에서 만들지 않는다
- 진단명·처방·투약을 단정하는 문구를 넣지 않는다
- 검사지 참고범위 없이 앱이 만든 기준으로 정상/비정상을 말하지 않는다
- 테라코타(`accent`)를 상태 색처럼 쓰지 않는다
