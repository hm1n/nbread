# SEED Design 심화 조사

출처: github.com/daangn/seed-design (packages/rootage/*.yaml, components/*.yaml, docs/content/**.mdx). 라이선스 Apache 2.0, 브랜드 리소스(carrot, manner-temp, 당근 문구)는 상표 보호라 가져오지 않음.

## 타이포그래피
- 폰트: 시스템 폰트 우선(-apple-system, Apple SD Gothic Neo), Windows만 Pretendard. fontScaling 켜면 iOS `html{font:-apple-system-body}`가 family를 덮으니 font-family는 body에 선언
- medium 500은 Android에서 더 두꺼워 보임
- t1 11/15, t2 12/16, t3 13/18, t4 14/19, t5 16/22, t6 18/24, t7 20/27, t8 22/30, t9 24/32, t10 26/35, t11 28/38, t12 32/42, t13 40/52, t14 48/60. rem, `-static`은 px 고정
- weight regular 400, medium 500, bold 700
- 시맨틱 스타일 3개: screenTitle(t10 bold), articleBody(t5, lh t6), articleNote(t4, lh t5). 본문은 줄 높이 한 단계 크게
- t1~t5 본문, t6~t10 제목, t11~t14는 480px 이상만
- 실사용: Top Nav 타이틀 t6 bold(최대 1.2배 스케일), Bottom Sheet 타이틀 t8 bold 설명 t5, Alert Dialog 타이틀 t7 bold, List 제목 t5 상세 t3, 버튼 large t6

## 색
- `{fg|bg|stroke}.{role}-{variant}-{state}`. fg에는 pressed 없음
- fg: neutral, neutral-muted, neutral-subtle, neutral-inverted, placeholder, disabled, {role}, {role}-contrast, on-{role}-solid
- bg: {role}-{solid|weak}(-pressed), neutral-solid, neutral-solid-muted, neutral-weak, neutral-weak-alpha, neutral-muted, neutral-subtle, disabled, overlay, overlay-muted, transparent(-pressed/-selected), layer-basement, layer-default, layer-floating
- stroke: {role}-{solid|weak}, neutral-{contrast|solid|weak|muted|subtle}, focus-ring. 모양을 만드는 선은 neutral-weak, 섹션 구분은 neutral-muted
- 역할: brand, neutral, positive, warning, critical, informative (magic은 AI용)
- 팔레트는 적응형: 같은 이름이 라이트와 다크에서 반대로 매핑(gray-00 라이트 흰색, 다크 검정). 역할 토큰 대부분은 두 테마 같은 단계 참조
- 레이어: basement 라이트 gray-200 다크 gray-00, default gray-00/gray-100, floating gray-00/gray-200. 다크에선 높을수록 밝음
- APCA: 읽는 텍스트 Lc 75(권장 90), 기타 Lc 60(16px 미만 bold), placeholder disabled Lc 30

## 크기 토큰
- dimension x0_5=2 x1=4 x1_5=6 x2=8 x2_5=10 x3=12 x3_5=14 x4=16 x4_5=18 x5=20 x6=24 x7=28 x8=32 x9=36 x10=40 x12=48 x13=52 x14=56 x16=64
- 시맨틱: between-chips 8, global-gutter 16(safe area 경계부터), component-default 12, nav-to-title 20, screen-bottom 56, between-text 6
- radius r0_5=2 r1=4 r1_5=6 r2=8 r2_5=10 r3=12 r3_5=14 r4=16 r5=20 r6=24 full
- shadow s1 0 1px 4px, s2 0 2px 10px, s3 0 4px 16px. 다크에서 약하므로 소수 요소만
- elevation 전역 0 basement, 1 default, 2 시트, 3 다이얼로그. 높이 표현은 surface color, shadow, stroke
- stroke width 전역 토큰 없음(1px, focus 2px)
- easing [0.35,0,0.35,1], enter [0,0,0.15,1], exit [0.35,0,1,1], enter-expressive [0.03,0.4,0.1,1]. 색 전환과 누름 150ms
- breakpoint base 0, sm 480, md 768, lg 1280, xl 1440

## 컴포넌트 (정산 앱 관련)
- Action Button: brandSolid neutralSolid criticalSolid neutralWeak brandOutline neutralOutline ghost / xsmall 32 full, small 36 r2, medium 40 r2, large 52 r3(라벨 t6) / Solid 화면당 1, Outline과 Solid 혼용 금지, 3개 이상 나란히 금지, dismiss와 CTA 3:7
- List Item: 패딩 12/16, 제목 t5 상세 t3, prefix 아이콘 22 suffix 18, pressed 시 좌우 6px 안쪽 r10 배경, 행 전체 클릭, concentric radius
- List Header: 16/8, t4
- Bottom Sheet: 최대 너비 480 높이 90%, 위 r6=24, 타이틀 t8 bold, 결제와 복잡한 입력은 닫기 버튼과 핸들 제거, snap point 쓰면 핸들 필수
- Alert Dialog: 최대 너비 272, r5=20, 패딩 20, 타이틀 t7 bold, 액션 2개 이하, 바깥 탭 안 닫힘, 되돌릴 수 없으면 Critical
- Snackbar: 최소 높이 44, 최대 너비 464, r2, t4, default positive critical, 4초, 터치 중 정지, 한 번에 1개, 액션 1개
- Page Banner: 6 tone × weak solid, 페이지 맨 위 1개, 경고 오류는 닫기 불가
- Callout: 패딩 14, r2_5, 최소 높이 50
- Badge: solid outline weak × 6 tone, large 24 t2 r1_5, medium 20 t1 r1
- Chip: 32/36/40, full, t4 medium
- Tabs: line 44/40, indicator 2px, fill 5개까지
- Segmented Control: 최소 높이 34, 4개 이하, 화면당 1. Tabs는 이동, Segmented는 화면 안 조작
- Text Input: outline large 52 r3 패딩 16 t5, medium 40 r2 t4, focus invalid 2px
- Field: 금융 정보는 인라인 검증, 작성 중 이탈 시 Alert Dialog
- Checkbox Radio 20/24, Switch 52×32 thumb 26(바로 적용되는 설정)
- Skeleton shimmer 1.5초, Progress Circle 40/24
- Top Navigation: 높이 56, iOS Android theme 분리, Back은 이전 단계, Close는 플로우 종료
- Avatar 20~80
- Result Section: Large 전체 화면, Medium 영역 안
- Progress Bar 컴포넌트 없음

## Foundations와 Patterns
- Feedback: 누름은 색 기본, 색과 scale 150ms, scale은 세로 2px 줄어드는 거리 기준 공식, reduced motion이면 scale 끔
- Iconography: 기본 24, 최소 12, 아이콘 버튼 터치 40~44
- Loading: 1초 이내 표시 안 함, 1~4초 Circle/Skeleton, 4~10초 안내 문구, 10초 이상 진행률과 예상 시간, 1분 이상 백그라운드와 취소
- Safe Area: 누를 요소는 safe area 안, 배경은 끝까지
- 날짜 줄임 `7. 16.`

## 스펙 구조
`kind: ComponentSpec` → schema(slots, variants) + definitions(`variant=값, size=값` → 상태 → 슬롯 → 속성: 토큰 참조). 문서는 Anatomy, Properties, Guidelines, Specification.
