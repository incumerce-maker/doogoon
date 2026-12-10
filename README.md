# doogoon
두근 — 반려동물 건강 노트 PWA

진단·처방이 아니라, 보호자가 증상과 검사 수치를 넣으면 **쉬운 해설과 진료실 질문**을 뽑는 앱입니다.
기록은 기본으로 이 기기에만 저장되고(체험 모드), 로그인하면 계정(Supabase)에 저장되어 기기를 바꿔도 이어집니다.

## 실행

빌드 도구가 없습니다. 정적 파일을 그대로 서빙하면 됩니다.

```bash
python3 -m http.server 8080     # 이 폴더에서
# http://localhost:8080
```

라이브: https://incumerce-maker.github.io/incumerce/

## 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 화면 껍데기(상단·탭·시트) |
| `app.js` | 모든 화면과 저장(localStorage) 로직 |
| `data.js` | 검사 항목·증상·진료비·백과사전 데이터 |
| `styles.css` | 디자인 토큰과 컴포넌트 |
| `cloud.js` | 계정·클라우드 동기화(Supabase Auth + Postgres) |
| `config.js` | Supabase URL·공개 키. 비우면 체험 모드 |
| `vendor/supabase.js` | supabase-js 2.120.0 (오프라인에서도 열리도록 저장소에 동봉) |
| `sw.js` | 서비스워커(오프라인 캐시) |
| `supabase/schema.sql` | 표 4개 + RLS 정책 16개 |
| `supabase/README.md` | Supabase 프로젝트 연결 10분 안내 |
| `tests/cloud-mock.html` | 동기화 로직 테스트(가짜 클라이언트, 서버 불필요) |
| `design/DESIGN.md` | 디자인 토큰·컴포넌트 규칙 |

## 계정 저장 켜기

1. `supabase/README.md` 대로 프로젝트를 만들고 `supabase/schema.sql`을 SQL Editor에서 실행
2. `config.js`의 `SUPABASE_URL`·`SUPABASE_ANON_KEY` 채우기
3. 앱 → 상단 사람 아이콘 → 회원가입

값을 비우면 다시 체험 모드로 돌아갑니다. `service_role` key는 어디에도 넣지 않습니다.

## 테스트

- 화면: 로컬 서버 → 모바일 390×844에서 탭 6개·저장 후 새로고침·로그인 시트
- 동기화 로직: `/tests/cloud-mock.html?scenario=first` → `?scenario=second`

## 지켜야 할 선

`CLAUDE.md` §8 참고. 진단·처방 금지, 초록은 "응급 위험징후 확인 안 됨"까지만, 검사 판정은 검사지
인쇄 참고범위 기준, 진료비는 2025 농림축산식품부 조사 중간값만, 보호자 연락처는 수집하지 않음.
