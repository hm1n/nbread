# 해외 플랫폼, 자동화 신뢰, 핀테크 리서치

등급: 공식(플랫폼 문서, 공식 도움말, 공식 블로그), 2차. 강도: 강(공식 원문 확인), 중(공식 일부 확인), 약(2차 하나).

## 1. 원칙

### A. 플랫폼 공통 (모두 공식/강)
- P1 터치 영역 큰 값 기준. Apple 44pt, Android 48dp. https://developer.apple.com/design/human-interface-guidelines/buttons https://developer.android.com/guide/topics/ui/accessibility/apps → 모든 탭 영역 48px 이상
- P2 글자 200% 확대에 깨지지 않음. https://developer.apple.com/design/human-interface-guidelines/accessibility → 금액, 입금자명, 버튼 라벨 안 잘림
- P3 명암비 작은 글자 4.5:1, 큰 글자 3:1 → 회색 뱃지도 통과
- P4 시트는 한 번에 하나. https://developer.apple.com/design/human-interface-guidelines/sheets → 다른 정산 선택은 같은 시트 안에서 전환
- P5 시트에 닫는 수단, 세 버튼 금지
- P6 알림창 절제. 정보 전달, 앱 시작, 되돌릴 수 있는 삭제에 쓰지 않음. https://developer.apple.com/design/human-interface-guidelines/alerts → 제외는 실행 취소 토스트, 연결 끊김은 화면 안 표시
- P7 권한은 기능 쓰는 순간에, 거절해도 앱 사용 가능. https://developer.android.com/training/permissions/requesting https://developer.apple.com/design/human-interface-guidelines/privacy → 첫 실행 권한 요청 없음, 수동 정산 전부 가능
- P8 Android 특별 권한은 앱 안에서 목적과 방법 설명, 거절 선택지, 돌아오면 재확인. https://developer.android.com/training/permissions/requesting-special
- P9 거절 후 조르지 않음 (persistent nagging) → 전체 화면 막는 경고 없음
- P10 iOS 권한 직전 화면은 버튼 하나 "Continue", 닫기 없음 (P8과 충돌, 2장)
- P11 safe area, Android 15 targetSdk 35 edge-to-edge 강제. https://developer.android.com/develop/ui/views/layout/edge-to-edge → 하단 버튼 가림 없음, 스와이프는 제스처 영역 회피
- P12 햅틱 짧고 일관. https://developer.android.com/develop/ui/views/haptics/haptics-principles https://developer.apple.com/design/human-interface-guidelines/playing-haptics → 성공은 확정만, 경고는 실패만
- P13 푸시에 민감 정보 금지. https://developer.apple.com/design/human-interface-guidelines/notifications
- P14 탭 바는 이동 전용, 비어도 숨기지 않고 이유 표시. https://developer.apple.com/design/human-interface-guidelines/tab-bars → 확인 대기 0건이면 "모두 확인했어요"

### B. 자동화 신뢰
- T1 언제 믿고 언제 직접 판단할지 알림. https://pair.withgoogle.com/chapter/explainability-trust/ (공식/강) → 설정에 자동 처리 경우와 직접 확인 경우 나란히
- T2 설명은 일부만 ("The best explanation is likely a partial one") → 근거 조건 2~4개
- T3 신뢰도는 숫자 대신 범주, 범주마다 할 일 → 퍼센트 없음
- T4 확신 낮으면 N-best 후보 → 적합도 순, 한 번 탭 선택
- T5 판단에 영향 없으면 신뢰도 숨김 → 완료 목록에선 접고 상세에서 펼침
- T6 수집 범위와 삭제 방법 공개 → 동의 화면에 대상 앱, 항목, 끄기, 지우기
- T7 실패하면 다음 길과 통제권. https://pair.withgoogle.com/chapter/errors-failing/ → 실패 카드에 이유와 "직접 고르기"
- T8 금융은 고위험, 오류 허용 낮게 → 조건 하나라도 애매하면 자동 처리 안 함
- T9 HAX G11/11A Local explanations. https://www.microsoft.com/en-us/haxtoolkit/library/pattern/ → 자동 정산 상세마다 근거
- T10 HAX G9 9A 분류 변경, 9C 자동 동작 취소, 9E 일괄 편집 → 반영 취소 2탭 이내
- T11 HAX G10/10A 실행 전 모호성 해소 → 후보 2개 이상이면 확인 대기
- T12 HAX 16A Feedforward, 16B Feedback → 확정 버튼 근처 "확정하면 다음부터 자동 처리돼요"
- T13 HAX G17 전체 끄기
- T14 확인 알림창은 되돌릴 수 없는 일에만, 버튼에 결과. https://www.nngroup.com/articles/confirmation-dialog/ → "반영 취소"와 "유지하기"
- T15 시스템 상태 가시성. https://www.nngroup.com/articles/visibility-system-status/ → 마지막 수집, 처리 결과, 권한 상태 한 화면
- T16 사람처럼 말하지 말고 사실을. https://www.nngroup.com/articles/explainable-ai/ (공식/중)

### C. 핀테크
- F1 검토함 하나, 0건 목표 ("To Review inbox at 0"). https://help.copilot.money/en/articles/8182433-copilot-intelligence-for-spending (공식/강)
- F2 자동 처리 표식 Intelligence badge, 확신 낮으면 미적용 → "자동" 뱃지
- F3 틀리면 top two guesses 맨 앞. https://www.copilot.money/dispatch/copilot-intelligence
- F4 매칭 Undo 시 For Review로 복귀. https://quickbooks.intuit.com/learn-support/en-sg/bank-registers/unmatch-or-move-bank-transactions-after-reviewing-them/00/381264 → 반영 취소하면 입금은 확인 대기, 정산은 미납
- F5 Match details 안에 Unmatch. https://support.ynab.com/en_us/approving-and-matching-transactions-a-guide-ByYNZaQ1i.md
- F6 카드 모드와 목록 모드, 목록에서 일괄 처리
- F7 내부 상태를 사용자 말로, unknown도 이름. https://docs.wise.com/guides/product/send-money/tracking/transfer-statuses → 상태 문구표
- F8 앱 밖 결제 기록. https://kb.splitwise.com/getting-started/how-do-i-use-splitwise → 수동 정산
- F9 사람별 잔액 맨 위. https://monzo.com/blog/2018/12/13/shared-tabs (공식/중) → 색 외 텍스트
- F10 미가입자에게 링크 요청. https://monzo.com/help/monzo-with-friends/split-costs-with-pals-web (Revolut 403)
- F11 다시 알리기와 요청 기록 (Venmo, 2차/약) → "11/25 요청함"

## 2. iOS와 Android 차이와 단일 웹 UI 권장안

| 주제 | iOS | Android | 권장안 |
|---|---|---|---|
| 터치 | 44pt | 48dp | 48px 공통 |
| 글자 | Dynamic Type 200% | sp | rem 기반. Capacitor 웹뷰 시스템 글자 크기 반영 미검증 |
| 시트 | detent, 한 번에 하나 | scrim, 끌어서 닫기, drag handle | 손잡이 있는 바텀시트, 절반과 전체 두 단계, 겹치지 않음 |
| 뒤로 | 가장자리 스와이프, 상단 버튼 | 시스템 뒤로, predictive back | 라우터 기록을 시스템 뒤로와 맞춤, 시트 먼저 닫힘, 상단 뒤로 버튼 공통 |
| 가장자리 | safe area | edge-to-edge 강제 | env(safe-area-inset-*), 스와이프는 가장자리에서 떨어뜨림 |
| 권한 | 버튼 하나, 닫기 없음 | 설정 이동, 거절 선택지 | 충돌, 아래 해결안 |
| 수집 | 단축어 개인 자동화, 기기별 | NotificationListener | 설정 단계만 분리, 상태 화면은 마지막 수집, 권한 상태, 테스트 보내기 공통 |
| 실행 취소 | 되돌릴 수 있는 동작에 알림창 금지 | Snackbar 액션 하나 | 토스트와 실행 취소, 되돌릴 수 없는 것만 알림창 |
| 햅틱 | 정해진 뜻 | 짧고 선명 | Capacitor Haptics notification(Success/Warning/Error), selectionChanged만 |
| 하단 탭 | 이동 전용 | M3 원문 미확인 | 탭 3~4개, 아이콘과 한 단어 라벨 |

권한 해결안 (에이전트 추론 포함)
1. 공통 "자동화 소개": 수집 범위와 자동 처리 기준, "자동화 켜기"와 "나중에"
2. 플랫폼별 "권한 직전": Android는 설정 화면 할 일 그림과 "설정 열기"/"나중에". iOS 시스템 권한 알림 직전엔 "계속" 하나. iOS 단축어 설정은 시스템 알림이 아니라 "나중에" 가능
3. 복귀 시 상태 재확인과 "테스트 입금 알림 보내기" (PRD 설정 완료율)

## 3. 자동화 신뢰 패턴
1. 처음 켤 때 범위 (HAX G1 G2, Copilot은 30건 검토 후 자동 분류): "처음 들어온 입금자는 직접 확인해요." "확인한 입금자가 정확한 금액을 보내면 자동으로 처리해요." "금액이 다르거나 후보가 여럿이면 다시 물어봐요."
2. 애매한 입금은 후보와 근거 (HAX 10A, N-best, img/09-copilot-intelligence.png): 상단 금액, 표시명, 시각. 가운데 1순위 추천과 근거 칩(이름 일치, 금액 일치, 기간 일치, 처음 보는 이름, 아이콘+텍스트). 하단 확정, 다른 정산 선택, 관련 없음. 확정 근처 feedforward.
3. 자동 처리 후 표식과 근거: "자동" 뱃지, 상세에 PRD 5장 조건 체크리스트(허용 앱, 별칭 일치, 정확한 금액, 미납 후보 1건, 중복 아님), Wise식 상태 문구표
4. 쉽게 되돌림 (HAX 9A 9C, QuickBooks, YNAB, Copilot): "반영을 취소했어요. 입금은 확인 대기로 옮겼어요. [실행 취소]", 알림창 없음, 별칭 삭제만 결과 적은 버튼으로 확인
5. 평소 상태 (NN/g, Wise unknown, HAX G17): "마지막 수집 3분 전", "권한 정상" 또는 "권한이 꺼져 있어요, 다시 켜기", "전송 대기 2건, 다시 보내기". 문제 있을 때만 홈 카드. "수집이 멈춰 있어서 입금을 확인할 수 없어요"

## 4. 퓨샷 카드
1. Copilot 검토 카드 (공식): "TRANSACTION TO REVIEW", 큰 금액, AI 표식 카테고리, EXCLUDE/SPLIT/RECURRING/REVIEW. 판단 재료와 행동이 한 화면, 제외가 주요 버튼. 거래 확인 대기. img/09-copilot-intelligence.png
2. YNAB (공식): "[#] New transactions" 배너, 카드 모드 스와이프 승인, 목록 일괄, Match details 안 Unmatch. 거래 확인 대기, 상세
3. QuickBooks (공식): For Review와 Categorised 탭, Undo 시 For Review 복귀. 정산, 확인 대기
4. Monzo Shared Tabs (공식, 2018): 상단 아바타와 사람별 잔액, 결제 목록, 하단 요약과 "Pay Tab". 색 의존은 피함. 그룹 상세 및 정산. img/07-monzo-shared-tab.png, img/08-monzo-shared-tab-add-payment.png
5. Wise 상태표 (공식): unknown, bounced_back 포함. 자동화 상태, 상세
6. Android 특별 권한 흐름도 (공식): 설명, 설정 이동, onResume 재확인, 거절 시 기능 축소. 자동화 설정. img/03-android-special-permission-workflow.svg
7. Apple 권한 사전 화면 (공식): 버튼 하나 "Continue", 보상 제시나 알림 흉내 금지. 자동화 설정 iOS. 이미지 없음
8. Apple 시트 medium detent (공식): 1순위 먼저, 끌어 올리면 다른 후보. 다른 정산 선택 시트. 이미지 없음
9. Material Snackbar/BottomSheet (공식 GitHub): 액션 하나, 하나만 표시, drag handle. 확인 대기. img/05-m3-snackbar-anatomy.png, img/06-m3-bottomsheet-modal.png
10. Android edge-to-edge 제스처 영역 그림 (공식). 전체. img/04-android-system-gesture-insets.png
11. HAX 패턴 (공식): G1~G18, 9A 9C 9E 10A 11A 16A 16B G17. 리뷰 체크리스트로 사용
12. Splitwise (공식): Settle up과 앱 밖 결제 기록. 그룹 상세 및 정산

## 5. 미확인
- m3.material.io 본문 못 읽음 (JS 렌더링), Android 문서와 Material GitHub로 대체
- Apple HIG 이미지 경로 못 찾음
- HAX CHI 2019 논문 본문 미검증
- docs.wise.design 404
- Revolut Group Bills 403, 검색 요약만
- Venmo 공식 문서 없음, 2차 하나
- Splitwise 독촉과 빚 단순화 미확인
- Monzo 현재 Split 화면 미확인, 카드는 2018
- Xero 자동 대사 근거 없어 제외
- iOS 단축어 알림 트리거 미확인, PRD V-02 따름
- Capacitor 웹뷰 시스템 글자 크기 반영 미확인

원본 텍스트는 raw/ 폴더.
