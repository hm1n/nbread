# 당근 리서치

공식: seed-design.io, github.com/daangn/seed-design, careers.daangn.com, 당근 App Store. 강도 상(공식 규칙), 중(공식 사례), 하(2차, 일부 확인).
SEED 문서 원문: https://github.com/daangn/seed-design/blob/dev/docs/content/<경로>.mdx

## 1. 원칙

### A. 말하기와 글쓰기 (foundations/writing, voice-and-tone)
- P1 익숙한 단어, 기술 용어와 한자어 회피 ("대화할 수 없어요" vs "대화가 불가능합니다"), 상 → 불가 처리 파싱 매칭 에러 금지
- P2 데이터 변화보다 사용자 행동 ("후기를 보냈어요" vs "작성을 완료했어요"), 상 → "민지님 5,000원을 받았어요"
- P3 오류에 해결 방법, 문제 근처, aria-live, 상 → 오류마다 설명 한 줄과 행동 버튼 1개
- P4 한 문장 한 내용, 화면 한 목적, 상 → 카드 설명 두 문장 이하
- P5 긍정문 능동문 기본, "가이드보다는 좋은 문장이 먼저" 예외, 상
- P6 주의 필요한 자동 메시지에만 ~니다, 존칭 최소, 중
- P7 숫자는 아라비아, 상태값은 붙여 씀("예약중"), 상
- P8 제목 버튼 라벨 20pt 이상에 마침표 없음, 한 문장 Snackbar도 없음, 상
- P9 기능 이름보다 목적("채팅으로 거래하기"), 상 → "카카오톡으로 납부 요청하기"
- P10 명확한, 이해하기 쉬운, 사려깊은. 톤은 활기차고 친절한, 상 → 납부 요청에 비난 없음

### B. 화면 구조와 컴포넌트
- P11 심각도와 범위로 컴포넌트 선택. Snackbar 4초 1개 액션 최대 1, Page Banner 상단 화면당 1, Callout 본문 국소, 닫을 수 있는 안내는 경고 오류에 금지 (snackbar, page-banner, callout), 상 → 권한 해제는 닫을 수 없는 Page Banner, 자동 반영 결과는 "되돌리기" Snackbar
- P12 되돌릴 수 없는 일은 Alert Dialog, 액션 2개 이하, 설명 필수, 바깥 탭으로 안 닫힘, 여러 선택지는 Menu Sheet (alert-dialog), 상 → 자동 정산 취소는 Dialog, 다른 정산 선택은 시트
- P13 실수하면 안 되는 바텀 시트는 핸들 없이 닫기 버튼, 높이 90% 이하, 너비 480px 이하, 길면 페이지 (bottom-sheet), 상
- P14 가장 강한 버튼 화면당 1, 3개 이상 나란히 금지, 그만두기와 주요 버튼 3:7, 동사형 라벨 (action-button), 상
- P15 브랜드 색은 핵심 행동에만, 대부분 CTA는 Neutral Solid, 상
- P16 빈 상태 성공 실패는 같은 Result Section 틀, 다음 행동, 실패 시 뒤로 닫기 돌아가기 다시 시도 구분, 상
- P17 로딩 시간별 표시: 1초 이내 없음, 1~4초 Circle 또는 Skeleton, 10초 이상 진행률과 예상 시간, 1분 이상 취소나 백그라운드 (patterns/loading), 상
- P18 List Item은 Prefix Title Detail Suffix, 상호작용 겹침 금지, 새 항목 Highlighted, 좌우 16px 이상, 상

### C. 신뢰와 권한
- P19 권한마다 [필수]/[선택], 이유, 거절 결과 (App Store apps.apple.com/kr/app/id1018769995), 중
- P20 신뢰 근거는 아이콘과 한 줄 텍스트 세로 목록, 보조 정보 흐리게 (seed-design.io/updates/how-seed-evolved), 중
- P21 위험 신호에 수정 도움, 추가 인증, 제재 순 단계 대응, 겁주지 않고 이유 설명 (careers.daangn.com/blog/post/interview-trust-safety-team/), 중 → 불확실 입금은 중립 톤, Critical 색은 반영 취소 확인만
- P22 핵심 식별 정보는 가리지 않음, 예금주 이름 노출로 전환율 상승 (PD 인턴 글), 중 → 확인 대기 카드 첫 줄은 입금자 표시명과 금액
- P23 빈 입력창 대신 선택지나 초안, 키즈케어 칩과 AI 초안으로 작성 시간 78% 감소 (신입 PD 인턴 글), 중 → 납부 요청은 채워진 초안에서 시작

### D. 접근성과 기본 동작
- P24 색만으로 의미 전달 금지, APCA 가독 텍스트 Lc 75 이상(90 권장), 기타 Lc 60, 16px 미만 bold, placeholder Lc 30 (inclusive-design), 상
- P25 터치 44px 목표, 최소 24px, 시트 닫기 40px, 상
- P26 rem으로 사용자 글자 크기 따름, 고정은 -static 토큰만, 라벨 길면 버튼 세로 전환 (typography), 상
- P27 누름 반응은 색 변화 기본, 크기와 색 150ms, reduced-motion에도 색은 유지 (feedback, state), 상
- P28 0.2초 이하 작은 모션, 나타남과 사라짐 다른 곡선, 2초 넘는 애니메이션 회피 (motion), 상

## 2. 퓨샷 카드 (img/ 기준)
1. 당근페이 홈 진행중인 거래 (App Store 8번): 썸네일, "더치페이 · 받을 돈", 모임 이름, 굵은 금액, "자세히" 하나. P2 P14 P18 P22. 그룹 상세 및 정산, 확인 대기. appstore-daangnpay-home.png
2. 계좌 송금 개편 (PD 인턴 글): "어디로 보낼까요?", 입력창 하나, "내 계좌"와 "최근 송금 계좌", 첫 줄 이름 둘째 줄 은행 계좌. P22 P1 P18. 다른 정산 선택 시트. blog-pay-recent-transfer-name.jpg
3. 키즈케어 구인글 (신입 PD 글): 질문형 단계 제목, 칩 선택, "초기화"와 "4개 선택 완료" 3:7, AI 초안 편집. P23 P14 P10. 납부 요청 메시지. blog-alba-kidscare-question-flow.jpg
4. Critical Alert Dialog (Color Roles): "모임을 삭제할까요?", 잃는 것 한 문장, 약한 버튼과 Critical 버튼. P12 P4 P15. 반영 취소, 별칭 삭제. seed-color-role-role-critical-2.webp
5. 3:7 버튼 (Action Button): "초기화" Neutral Weak, "적용하기" Neutral Solid. P14 P15. seed-action-button-guidelines-multiple-layout-usage-1.webp
6. 버튼 위계 표와 브랜드 색 예. seed-action-button-guidelines-hierarchy-1.webp, seed-action-button-guidelines-brand-color-usage-1.webp
7. 아이콘과 한 줄 정보 목록 (Iconography): 16px 아이콘, 흐린 보조 정보, 필요한 줄에만 "복사". P20 P18. 거래 및 처리 상세. seed-usage-best-practices-informative-list.jpg
8. 프로필 신뢰 정보 개편 (how-seed-evolved): 인증 신호 아이콘 목록 카드, 값 왼쪽 근거 오른쪽 흐리게("36명 중 36명 만족"). P20 P24. 추천 근거, 자동 반영 근거. seed-evolved-10.webp(전 추정), seed-evolved-11.webp(후 추정)
9. 홈 피드 리스트 (App Store 2번): 필터 칩, 같은 순서 정보, 가격만 굵게. P18 P7. 그룹원 목록, 확인 대기 필터. appstore-feed-list.png
10. 권한 안내 문구 (App Store 설명): "최소한의 디바이스 권한", [필수]/[선택], 이유, 거절 결과. P19 P1. 자동화 설정
11. 컴포넌트 판단 표 (result-section, snackbar, page-banner, bottom-sheet): Anatomy, Properties, Guidelines(쓰지 말 때와 대안), Specification. P11~P13 P16. 자동화 상태, 확인 대기 빈 상태

## 3. 디자인 시스템 구조 메모
- 토큰 원본 packages/rootage/*.yaml (https://github.com/daangn/seed-design/tree/dev/packages/rootage). kind: Tokens, metadata, data.collection, data.tokens, 토큰마다 한국어 description. __generated__에 JSON MJS d.ts, CSS 변수와 Swift Kotlin enum
- Scale과 Semantic 두 층
  - 간격 x0_5~x16 (2~64px), 쓰임새 간격 global-gutter 16, nav-to-title 20, screen-bottom 56, between-text 6, component-default 12
  - Radius r0_5 2px ~ r6 24px, full
  - 글자 t1 11px ~ t14 48px rem, t11 이상은 sm 이상, -static 고정판, 스타일은 t5Regular 같은 Scale과 screenTitle 같은 Semantic
  - Duration d1 50ms ~ d6 300ms, Easing easing enter exit enter-expressive exit-expressive
- 색 역할 이름: fg/bg/stroke + 역할(brand neutral positive warning critical informative magic) + 변형(solid weak muted subtle contrast) + 상태(pressed selected), 레이어 bg.layer-basement/default/floating, fg.on-*-solid
- 모드 collections.yaml: 색 light dark, 모션 preferred reduced, 너비 base sm md lg
- 컴포넌트 components/*.yaml kind: ComponentSpec, 슬롯과 속성, JSON Schema
- 문서 같은 목차와 비교 표, Foundations에 Voice and Tone, Writing, Inclusive Design, State, Feedback, Motion
- AI 지원 https://seed-design.io/llms.txt , llms-full.txt, Docs MCP, Figma MCP, 저장소에 AGENTS.md CLAUDE.md ARCHITECTURE.md skills/
- 따라 할 핵심: 토큰마다 쓰임새 설명 한 줄, 컴포넌트 문서에 "쓰지 말 때와 대안" 표, 색은 역할 이름 먼저 값은 비움
- LICENSE NOTICE 존재 확인, 본문 미확인. 복사 전 확인 필요

## 4. 미확인
- medium.com/daangn 디자인시스템 글 403
- 당근 모임 게시글 403. 검색 요약: 입금자명이 본명이라 닉네임과 맞추기 어려움 (엔빵 문제와 같음, 하)
- 당근페이 더치페이 상세, 안심결제 구매확정, 동네인증 권한, 알림 목록 스크린샷 없음
- 리서치 방법론, 중장년 사용자 원칙 공식 문서 없음
- 당근페이 라이브톡 YouTube 미시청
- Alert Dialog UX 라이팅 문서는 비공개 Notion
- 프로필 개편 조회 44% 증가 수치는 원문 대조 안 함
- SEED 라이선스 본문 미확인
