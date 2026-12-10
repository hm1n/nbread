# 토스 리서치

## 출처 (공식은 토스 작성, 2차는 외부)
- PP10 공식 https://toss.im/tossfeed/article/tossproductprinciples
- WP8 공식 https://toss.tech/article/8-writing-principles-of-toss
- UXW 공식 https://toss.im/tossfeed/article/uxwriter-interview
- SIMP 공식 https://toss.im/tossfeed/article/importance-simplicity
- AIT-G 공식 https://developers-apps-in-toss.toss.im/landing-page/landing-page-en/design/consumer-ux-guide
- AIT-1 공식 https://toss.im/apps-in-toss/blog/mini-app-login-notification-timing
- AIT-3 공식 https://toss.im/apps-in-toss/blog/mini-app-ux-screen-design-guide
- LOAN 공식 https://toss.tech/article/loan_review
- MDC 공식 https://toss.tech/article/mysterydesignclub1
- TB-G 공식 https://www.tossbank.com/articles/34967
- TB-M 공식 https://www.tossbank.com/articles/travel-account
- BYL 2차 https://byline.network/2021/09/01-45/
- USER 공식 https://toss.im/tossfeed/article/usercentric
- INT 공식 https://toss.tech/article/interaction

## 1. 원칙 (강: 공식+정량, 중: 공식, 약: 2차)

- P1 한 화면에 핵심 메시지 하나 (PP10 One Thing, SIMP, 중). 가입 화면마다 다음 버튼 하나. 홈 서비스 나열 실험 효과 없어 금액 입력 하나만 남김. 기준: 제목 한 줄로 목적 설명, 주요 버튼 하나, 확인 대기 카드 한 장에 결정 하나.
- P2 읽지 않아도 다음 행동이 보임 (PP10 Clear Action, AIT-3, 중). 기준: 3초 안에 누를 곳 하나, 버튼 문구가 결과를 말함, 확정 뒤 완료 상태.
- P3 3초 안에 답하게 묻고 모르면 추천 (PP10 Easy to Answer, 중, BYL 실제 화면). 기준: 예/아니오 질문, 추천 아래 근거 한 줄, 적합도 순 후보와 1순위 기본 선택.
- P4 왜 필요한지 먼저 (PP10 Explain Why, Value First, AIT-1, 강, 진입 즉시 로그인 완료율 49.6%). 기준: 권한 화면에 무엇을 읽고 무엇을 읽지 않고 무엇이 좋아지는지. 제목은 결과를 말함.
- P5 요청은 필요한 순간까지 미룸 (AIT-1, SIMP, 강). 기준: 권한 없이도 그룹 관리와 수동 정산 가능, 자동화를 켜는 순간에 요청.
- P6 결과에 의미와 이유 (AIT-3, 중). 기준: "자동 정산됨" 옆 근거, 빈 목록에 이유, 수집 상태에서 입금 없음 단정 금지.
- P7 중요한 것을 가장 크게, 장식은 강조할 때만 (AIT-3, 중). 기준: 가장 큰 글자는 핵심 숫자, 확정 버튼 위치와 모양 일관.
- P8 같은 목적의 행동은 같은 방식 (LOAN, 중). 화면 패턴을 리스트, 단계별 작업, 언제든 여는 부가 정보 셋으로 정리. 기준: 모든 화면이 셋 중 하나, 취소 제외 다른 정산 선택은 같은 바텀시트.
- P9 기다리게 하지 않음 (PP10, AIT-G, 중). 기준: 불필요한 로딩 애니메이션 없음, 행 모양 스켈레톤(TDS ListRow.Loader).
- P10 쉬운 말과 단순한 규칙 (PP10 Casual Concept, Simple Policy, 중). 기준: 매칭 파싱 별칭 같은 내부 용어 없음, 자동 정산 조건 한 문장 설명.
- P11 강요 대신 권유, 거절할 길 (WP8, AIT-G 다크패턴, 중). 기준: 손실로 겁주는 문구 없음, 모든 시트에 닫기, 뒤로가기에 동의 시트 금지.
- P12 선택 UI는 모양보다 맥락 (MDC, 약~중, 15명 중 13명. 비판 https://ditoday.com/toss-tech-radiobutton/). 기준: 행 전체 터치, 선택 상태 분명.

## 2. 퓨샷 카드 (img/ 기준)

1. 계좌 추천과 근거 (BYL, 토스 제공 이미지): "혹시 이 계좌가 송윤아님의 계좌인가요?" + "이전에 송윤아 이름으로 송금한 적이 있어요" + 계좌 카드 하나. P3 P6. 거래 확인 대기. 11-byline-account-recommend.jpg
2. "얼마를 갚을까요?" 바텀시트 (WP8): 설명 지우고 두 줄 선택지만. P1 P3. 확인 대기 시트. 03-wp-focus-key-message.png
3. 나가기 다이얼로그 (WP8): "지금 그만두면 … 받을 수 없어요" → "다음에 할까요?", 왼쪽 "닫기". P11. 자동화 끄기, 반영 취소. 04-wp-suggest-over-force.png
4. 예측 가능한 행 문구 (WP8): "다른 곳에서 후불결제 하기" → "내가 쓰는 브랜드 신청하기". P2. 지원 앱 목록, 납부 요청 버튼. 01-wp-predictable-hint.png
5. 감정을 담은 푸시 (WP8, UXW): "대출 잔액이 달라졌어요" → "드디어 대출 끝, 갚느라 고생 많으셨어요!". 수치 비공개. FR-10. 05-wp-hidden-emotion.png, 06-uxw-loan-notification.png
6. 완료 화면 (AIT-3): 체크, "청소 예약을 마쳤어요", "예약 내역 보기". P2. 자동화 설정 완료, 확인 대기 모두 처리. 08-ait-steps-and-done.png
7. 결과 숫자와 의미 (AIT-3): "72점" + "평균보다 조금 높아요" 배지 + 이유 카드 + "기록 이어가기". P6 P7. 거래 및 처리 상세. 09-ait-result-meaning.png
8. 크기 위계 (AIT-3). P7. 그룹 상세 상단 요약. 07-ait-consistent-design.png
9. 진입 즉시 동의 금지 (AIT-1): 동의 시트 대신 지도와 가격 먼저. P4 P5. 자동화 설정. 12-ait-consent-timing.png
10. 모임 정산 금액 입력 (TB-G): 큰 금액 입력과 "원", "최근 소비 내역 참고하기" 칩, 기본값 채운 카테고리와 결제일. P2 P3. 수동 정산. 10-tossbank-group-settle-input.png
11. 빈 문장 없애기 (WP8): 이미지 차이 판독 불확실. 02-wp-remove-empty.png
12. 홈은 금액 입력 하나 (SIMP, 이미지 없음). 엔빵 첫 화면에 "확인할 입금 N건" 하나.
13. 주거래 계좌 설정 (BYL): 사용자 70~80% 설정, 45% "편해졌다". 미납자 위로 모으는 정렬.

## 3. UX 라이팅
- 코어밸류: Clear, Concise, Casual, Respect, Emotional (WP8)
- 8원칙: Predictable hint, Weed cutting, Remove empty sentences, Focus on key message, Easy to speak, Suggest over force, Universal words, Find hidden emotion (WP8)
- 문법 (AIT-G): 해요체, 능동형(수동형은 종료 만료, 인과, 안심 문구만), 부정형 축소(정책 차단, 기능 제한, 안심 문구만), 과한 높임 금지, 명사 나열 대신 동사, 에러 아닌 곳에 느낌표 아이콘 금지
- 버튼과 시트 (UXW, AIT-G, AIT-3): 두 버튼 다이얼로그 왼쪽은 "닫기"나 "다음에", 시트 제목 한 줄, 단일 CTA는 "~하기", 단순 이동은 "확인" "다음", 버튼은 결과를 말함("결과 보기"), 버튼 위 설명 반복 금지
- 예: "알림을 허용해 주세요" → "예약 하루 전에 알림으로 알려드릴게요". "데이터가 없습니다" → "아직 기록이 없어요. 첫 기록을 남기면 여기에 보여드릴게요."

## 4. 미확인
- INT 아티클의 시간, easing, 배율 숫자. 아티클에 없어서 숫자는 foundations.md 6장, 7장을 따름
- Simplicity 21~25 세션 본문 (사이트 열리지 않음)
- "한 화면에 하나" 정확한 한국어 문구 (가장 가까운 공식 표현 One Thing)
- 토스 앱 송금, 더치페이, 알림, 권한 실제 스크린샷 (App Store 빈 이미지, Mobbin 404)
- 모임통장 회비 화면 이미지 내용, 입금과 모임원 연결 방식
- TDS 바텀시트 토스트 다이얼로그 공개 규칙
- 확인한 수치: 로그인 완료율 49.6% (AIT-1), 15명 중 13명 (MDC), 주거래 설정 70~80% (BYL), 대출 진입 문구 변경 후 신청 144% 증가 (USER)
- 보이스톤 메이커는 2차만 https://byline.network/2022/06/08-88

## 5. 인터랙션 (INT, 중, 2026-12-10 정리)

엔빵 UI 인터랙션 고도화 때 판단 기준으로 썼어요. 숫자 기준은 없고 판단 기준만 있어요. 적용 결과는 `design/design-system/foundations.md` 6장 모션 판단 기준 M1~M8이에요.

| 기준 | 아티클 근거 | 엔빵 적용 |
| --- | --- | --- |
| M1 모션으로 피드백과 상황 전달 | "인터랙션은 유저에게 더 명확한 피드백을 줄 수 있고 … 화면 안에서 어떤 일이 일어나고 있는지 쉽게 전달" | 시트, 다이얼로그, 토스트의 나가는 모션 |
| M2 작은 터치 반응부터 | "회색 배경만 나오는 것이 아니라 더욱 눌리는 느낌이 나도록 간단한 모션을 추가" | 버튼 누름 배율, 체크박스, 스위치 |
| M3 상황별 모션을 미리 만들어 이름으로 씀 | 들어오고 나갈 때, 강조할 때 쓰는 모션을 컴포넌트로 만듦 | `motion-*` 이름 표 |
| M4 한 요소에 모션 하나 | Rally 공통 스펙 "하나의 타겟엔 하나의 모션만" | 확인 대기 카드를 바깥 틀과 안쪽 내용으로 나눔 |
| M5 여러 요소는 타임라인으로 | 여러 타겟에 모션을 붙일 때 쓰는 "타임라인" 개념 | 시트 내려감, 카드 빠짐, 토스트 순서 |
| M6 이름 붙인 easing과 시간 | "bezier.expo, spring.quick처럼 이름을 지어주는 일 … 공통의 언어" | 시간과 easing을 CSS 변수 하나에서 읽음 |
| M7 적은 공수로 같은 효과 | 리스트를 직접 움직이는 대신 레이어를 띄워 한 화면처럼 보이게 한 사례 | 접는 묶음을 브라우저 기본 기능으로 |
| M8 정적으로 충분하면 넣지 않음 | "정적인 UI로도 전달할 수 있는 가치라면 인터랙션은 Good to have" | 금액 숫자 올라가기, 막대 처음 채우기 제외 |

- 인용은 서브에이전트가 2026-12-10에 원문에서 옮겼어요. 메인 세션에서 원문을 다시 대조하지는 않았어요.
- 퓨샷 카드는 아직 만들지 않았어요. 지금은 원칙 근거로만 써요.
