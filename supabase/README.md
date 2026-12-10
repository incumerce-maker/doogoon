# 두근 클라우드(Supabase) 설정 — 10분

두근은 **로그인 없이도 그대로 동작합니다(체험 모드)**. 아래를 하면 기록이 계정에 저장되어
기기를 바꾸거나 브라우저를 지워도 이어집니다. 무료 티어로 충분합니다.

> 이 저장소의 `config.js`에는 이미 `doogoon` 프로젝트(`ebzqofehigpgmigdzpca`, 서울 리전)의
> URL과 publishable key가 들어 있고, `schema.sql`도 적용되어 있습니다.
> 새 프로젝트를 따로 쓸 때만 아래 1~4를 다시 하세요.

## 1. 프로젝트 만들기

1. https://supabase.com → Sign in → **New project**
2. 이름 예: `doogoon` · 지역 **Northeast Asia (Tokyo / Seoul)** 중 가까운 곳 · DB 비밀번호는 따로 보관
3. 프로젝트가 준비될 때까지 1~2분 기다립니다.

## 2. 표 만들기 (schema.sql)

1. 왼쪽 **SQL Editor** → **New query**
2. 이 폴더의 `supabase/schema.sql` 전체를 붙여넣고 **Run**
3. 확인: `select tablename, policyname, cmd from pg_policies where schemaname='public' order by 1,3;`
   → 표 4개 × 정책 4개 = **16줄**이 나오면 정상입니다.

`schema.sql`은 다시 실행해도 안전합니다. 표 4개(`pets`, `symptom_logs`, `lab_results`, `notes`)를
만들고 RLS를 켜서 **본인 행만** 읽고 쓸 수 있게 잠급니다.

## 3. 앱에 값 두 개 넣기

**Project Settings → API** 에서 복사해 `config.js` 에 넣습니다.

| 대시보드 이름 | config.js |
|---|---|
| **Project URL** (`https://xxxx.supabase.co`) | `SUPABASE_URL` |
| **anon public** key (`eyJhbGci…`) | `SUPABASE_ANON_KEY` |

```js
window.DG_CONFIG = {
  SUPABASE_URL: "https://xxxx.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOi...",
  REDIRECT_URL: ""
};
```

- `anon` key는 **공개되어도 되는 키**입니다. 브라우저로 내려가며, 데이터 보호는 RLS가 합니다.
- **`service_role` key는 절대 넣지 마세요.** 그 키는 RLS를 통째로 우회합니다.
- 값을 비우면 다시 체험 모드로 돌아갑니다(앱은 그대로 동작).

## 4. 로그인 설정 (Authentication)

**Authentication → Sign In / Providers → Email**

- **Enable Email provider**: 켜짐
- **Confirm email**
  - 켜짐(기본): 가입 후 메일함의 인증 링크를 눌러야 로그인됩니다. 실제 사용자에게 맞는 설정입니다.
  - 끔: 가입 즉시 로그인. **무료 티어 기본 메일 발송은 하루 몇 통으로 제한**되므로,
    가족·지인 테스트 단계에서는 끄는 편이 편합니다.
- **Minimum password length**: 6 (앱도 6자로 확인합니다)

**Authentication → URL Configuration**

| 항목 | 값 |
|---|---|
| Site URL | 앱이 배포된 주소 (예: `https://incumerce-maker.github.io/incumerce/`) |
| Redirect URLs | 같은 주소 + `/**` (예: `https://incumerce-maker.github.io/incumerce/**`) |

비밀번호 재설정 메일의 링크가 이 주소로 돌아옵니다. 등록하지 않으면 메일 링크가 열리지 않습니다.

## 5. 확인 (5분)

1. 앱을 열고 상단 사람 아이콘 → **회원가입** → 이메일·비밀번호
2. (Confirm email이 켜져 있으면) 메일 인증 → **로그인**
3. 설정 화면 **두근 계정** 카드에 이메일과 "계정에 저장됨"이 보이는지
4. 검사 수치 하나를 바꾸고 새로고침 → 값이 남아 있는지
5. 폰이나 다른 브라우저에서 같은 계정으로 로그인 → 값이 내려오는지
6. **남의 데이터 차단 확인** (중요)
   - 계정 B를 하나 더 만들어 로그인한 뒤, 브라우저 콘솔에서:
     ```js
     await window.DGCloud.info() // userId 확인
     const { data } = await supabase.createClient(DG_CONFIG.SUPABASE_URL, DG_CONFIG.SUPABASE_ANON_KEY)
       .from('pets').select('*')   // 로그인 세션이 없으므로 0건
     ```
   - 또는 SQL Editor에서: `set role authenticated; set request.jwt.claims = '{"sub":"<B의 uuid>"}'; select count(*) from public.pets;` → B의 행만 나와야 합니다.

## 동기화 규칙 (앱 동작)

- 화면은 늘 **이 기기(localStorage)** 를 읽습니다 → 인터넷이 끊겨도 기록·조회가 됩니다.
- 로그인하면 **합칩니다**: 서버 기록을 내려받고, 이 기기에만 있던 기록도 올립니다.
  같은 날짜·항목은 서버 값이 우선입니다(마지막에 동기화한 기기 기준).
- 처음 로그인했고 서버가 비어 있으면 **"이 기기 기록을 올릴까요?"** 를 한 번 묻습니다.
  올리기 전 상태는 `dgsync.premerge.<user>` 로 기기에 보관합니다.
- 서버로 가는 것: 아이 프로필, 검사 수치, 증상 체크(하루 한 장), 진료 메모.
  가지 않는 것: 두근 포인트, 피드·공동구매·돌봄 문의(데모 데이터), 병원 전화번호.
- 진단·처방은 여전히 하지 않습니다. 저장 위치만 바뀝니다.

## 문제가 생기면

| 증상 | 확인 |
|---|---|
| 로그인 버튼이 "체험 모드"라고만 함 | `config.js` 두 값이 비어 있거나 오타 |
| `Invalid API key` | anon key 대신 service_role/다른 키를 넣음 |
| 가입은 되는데 로그인이 안 됨 | Confirm email 켜짐 → 메일 인증 필요 |
| 재설정 메일 링크가 안 열림 | URL Configuration 의 Redirect URLs 누락 |
| "동기화 실패 · 기기에 저장됨" | 오프라인·광고차단·회사 방화벽. 기록은 기기에 남아 있고 다음 로그인에 다시 올라갑니다 |
| 표를 다시 만들고 싶다 | `schema.sql` 재실행(데이터는 유지). 데이터까지 지우려면 SQL Editor에서 `drop table public.notes, public.lab_results, public.symptom_logs, public.pets cascade;` |
