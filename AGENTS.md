# AGENTS.md

이 저장소의 AI 에이전트 지침은 **`CLAUDE.md` 한 곳**에 있다. 여기서는 진입점만 알려 준다.

- Claude Code: `CLAUDE.md`를 자동으로 읽는다. 추가 설정 없음.
- Codex CLI / 기타 에이전트: 아래를 먼저 읽고 시작한다.

```
CLAUDE.md          — 공통 규칙(최우선). 최소 변경 사다리, 검증, 리뷰, 안전, 저장소별 프로필, 충돌 해소표
skills/            — 상황별 절차서. 작업 종류에 맞는 것만 읽는다
design/DESIGN.md   — UI를 만들거나 고칠 때 쓰는 디자인 토큰과 컴포넌트
```

## 30초 요약 (규칙을 다 읽기 전에 지킬 것)

1. 고칠 파일과 그 파일을 부르는 곳을 먼저 읽는다.
2. 새 코드가 가장 적은 방법을 쓴다. 요청 없는 기능은 만들지 않는다.
3. 성공 기준을 먼저 적고, 실제로 실행해 확인한다.
4. 돈·배포·데이터 삭제·외부 발송만 사용자에게 묻는다. 나머지는 진행하고 보고한다.
5. 보고는 `한 일 / 검증 / 못 한 것·위험` 세 줄로 끝낸다.

## 스킬 매핑

| 작업 | 읽을 스킬 |
|---|---|
| 작업 범위 정하기 | `skills/plan-first/SKILL.md` |
| 코드 쓰기 직전 | `skills/minimal-change/SKILL.md` |
| 구현 후 검증 | `skills/verify-loop/SKILL.md` |
| 리뷰·PR | `skills/code-review/SKILL.md` |
| 화면 확인(PWA) | `skills/browser-qa/SKILL.md` |
| UI 디자인 | `skills/design-md/SKILL.md` |

Codex에서는 슬래시 명령 대신 파일 경로를 직접 열어 읽으면 된다. 이 저장소는 훅·플러그인·MCP를 요구하지 않는다.
