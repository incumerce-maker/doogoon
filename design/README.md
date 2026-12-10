# design/ 참고 디자인 목록

`DESIGN.md`는 이 저장소가 직접 쓰는 디자인 시스템이다. **토큰은 이미 배포된 두근 PWA(`incumerce` 저장소 `gh-pages`의 `styles.css`)의 실제 값을 그대로 옮긴 것**이고(2026-12-11 확인), 여기에 문서화돼 있지 않던 규칙(신호 4단계, 접근성, 컴포넌트 용도)을 채웠다. 그래서 새 화면이 라이브 앱과 어긋나지 않는다.

이 폴더의 README는 **어디서 무엇을 참고했고, 무엇은 가져오지 않는지**를 남긴다.
참고 원본: https://github.com/VoltAgent/awesome-design-md (MIT, 134개 사이트 DESIGN.md 분석 모음, 2026-12-10 기준 138,569★)

## 이 프로젝트에 맞는 참고 6개

| 참고 | 원본 경로 | 가져올 것 | 가져오지 않을 것 |
|---|---|---|---|
| **Oura** | `design-md/oura/DESIGN.md` | 따뜻한 종이 캔버스(#f7f1e8 계열 발상), 액션 색 하나만 쓰는 절제, 카드 사이의 넓은 여백, 캡션의 낮은 목소리 | 전용 세리프(Editorial New), 사진 중심 히어로, 명품 톤 |
| **Notion** | `design-md/notion/DESIGN.md` | 따뜻한 미니멀, 부드러운 표면, 읽기 좋은 본문 리듬 | 세리프 제목, 아이콘 남용 |
| **Linear** | `design-md/linear.app/DESIGN.md` | 정밀한 간격 체계, 상태 표시의 일관성, 어두운 모드 설계 | 보라 액센트, 초소형 타이포 |
| **Wise** | `design-md/wise/DESIGN.md` | 금액·수치를 명확히 보여 주는 표 구조, 신뢰를 주는 단정한 색 | 밝은 초록 브랜드 색을 상태 색으로 쓰는 것 |
| **Apple** | `design-md/apple/DESIGN.md` | 정보 위계를 극단까지 줄이는 태도, 큰 숫자와 짧은 라벨 | 대형 제품 사진, 검정 풀블리드 |
| **Stripe** | `design-md/stripe/DESIGN.md` | 문서형 레이아웃의 밀도 조절, 캡션과 본문의 대비 | 그라디언트, 유리 효과 |

## 적용 원칙

0. **라이브 앱이 우선.** `styles.css`의 `:root` 값과 `DESIGN.md`가 다르면 `styles.css`가 맞다. 문서를 고친 뒤 코드를 고친다.
1. **구조만 가져온다.** 색값·폰트 파일·로고·사진·문구는 가져오지 않는다. 참고 사이트의 상표는 각 회사 소유다.
2. 폰트는 대체 매핑을 쓴다: Editorial New → Fraunces/Newsreader, AkkuratLL → Inter/Pretendard, Geist → Inter.
3. 참고에서 온 결정은 `DESIGN.md`의 해당 절에 "왜"를 한 줄로 남긴다. 출처 없는 스타일이 쌓이면 시스템이 무너진다.
4. 새 참고를 추가하려면 **이 표에 한 줄 추가**하고, 그 디자인에서 무엇을 가져오지 않을지도 함께 적는다.

## 쓰지 않는 참고

- 1win, mydealz처럼 도박·쿠폰성 커머스 톤: 두근의 신뢰감과 충돌
- Ferrari, Lamborghini, Bugatti, YSL 같은 럭셔리: 보호자가 병원비를 걱정하는 맥락과 정반대
- Wired, The Verge 같은 편집 실험체: 정보 밀도가 진료실 사용에 부적합

## 파일 사용법

에이전트에게 화면을 만들게 할 때:

```
design/DESIGN.md를 읽고, 그 토큰만 써서 '검사 수치 상세' 화면을 만들어줘.
없는 컴포넌트는 DESIGN.md의 Components 절에 먼저 추가하고 구현해줘.
```

원본 DESIGN.md를 직접 프로젝트에 복사하지 않는다. 필요한 부분은 이 폴더의 `DESIGN.md`로 **번역·축약**해서 옮긴다.
