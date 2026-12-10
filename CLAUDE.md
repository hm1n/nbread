# 엔빵 v2 작업 지침

금융 앱 입금 알림으로 구독료 납부를 확인하는 앱이에요. 가장 중요한 원칙은 **잘못된 자동 정산을 막는 것**이에요. 애매한 입금은 자동으로 처리하지 않고 사용자가 확인하게 해요.

## 기준 문서

- 제품 요구사항: Notion PRD. `ntn pages get 423e7e8fdd1281d584e9f43209353f05`로 읽어요.
- 기술 구조: `docs/architecture.md`
- 화면 구조: `docs/design/screen-structure.html`
- 디자인: `design/design-system/README.md`부터 읽어요. UX 원칙과 문구 규칙은 `design/research/PRINCIPLES-draft.md`예요.

문서와 다르게 구현해야 하면 먼저 사용자에게 물어봐요. 결정이 나면 해당 문서도 함께 고쳐요.

## 확인 명령

```bash
npm run check   # lint, typecheck, test, build를 차례로 실행해요
```

CI도 같은 명령을 실행해요. 작업을 마치기 전에 실행하고, 실패하면 결과를 그대로 알려요.

## 코드 구조

| 위치 | 역할 |
| --- | --- |
| `src/app` | 화면과 API. 화면 주소는 `src/lib/routes.ts`에 모아요 |
| `src/components/ui` | 여러 화면에서 쓰는 공통 컴포넌트 |
| `src/features/<기능>` | `types.ts`, `queries.ts`, `mutations.ts`, `model.ts`, `components/` |
| `src/mocks/db.ts` | API 연결 전 목 데이터 |

- 화면은 `queries.ts`와 `mutations.ts`만 통해 데이터에 접근해요. API를 붙일 때 이 두 파일의 함수 본문만 바꾸면 되게 해요.
- 계산과 판단 로직은 `model.ts`에 순수 함수로 두고 테스트를 함께 써요.
- 두 화면 이상에서 쓰는 UI는 `src/components/ui`로 분리해요.

## 디자인 규칙

- 색, 간격, 글자, 모션은 시맨틱 토큰만 써요. 예: `text-fg-muted`, `px-gutter`. 숫자 값을 직접 쓰지 않아요.
- 되돌릴 수 있는 동작은 실행 취소 토스트, 되돌릴 수 없는 동작만 다이얼로그로 확인해요. 원칙 P5예요.
- 모션은 `foundations.md` 6장의 판단 기준 M1~M8과 `motion-*` 이름을 따라요.
- 화면 문구는 해요체로 쓰고, 매칭, 파싱, 별칭 같은 내부 용어를 쓰지 않아요.

## 보안과 데이터

- 알림 원문과 기기 토큰은 로그에 남기지 않아요. 기기 토큰은 해시만 저장해요.
- 서버 전용 키는 `server-only` 모듈에서만 읽고 브라우저 코드나 저장소에 넣지 않아요.
- 정산 반영은 데이터베이스 고유 조건과 트랜잭션으로 중복을 막아요. 인공지능에게 정산 변경 권한을 주지 않아요.

## Git

- commit 메시지는 한국어 Conventional Commits예요. 예: `feat: 확인 대기 화면 추가`
- 한 commit에는 한 가지 목적만 담아요.
- `next-env.d.ts`는 Next.js가 만드는 파일이라 저장소에 두지 않아요. `npm run typecheck`가 다시 만들어요.
- PR은 `/pull-request` 스킬로 올려요. 브랜치 이름은 `{태그}/#{이슈번호}-{작업키워드}`예요.
