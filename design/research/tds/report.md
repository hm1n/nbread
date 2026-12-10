# TDS Mobile 심화 조사

출처: https://tossmini-docs.toss.im/tds-mobile/llms.txt , 앱인토스 디자인 문서, toss.tech, npm @toss/tds-mobile 2.5.1, @toss/tds-colors 0.1.0.
**라이선스: TDS는 앱인토스 서비스 안에서만 쓸 수 있음.** 엔빵은 구조와 규칙만 참고하고 코드, 에셋, 폰트는 가져오지 않음.

## 파운데이션
- 공개 문서는 Colors, Typography 두 개. Spacing, Radius, Elevation, Motion은 공개 스케일 없음
- 색 3단: 팔레트(grey/blue/red/orange/yellow/green/teal/purple 50~900, greyOpacity) → adaptive(라이트 다크 쌍, background, greyBackground, layeredBackground, floatBackground, dimmedBackground, hairlineBorder) → 컴포넌트 토큰(tPrimaryWeakButtonBackground 등)
- 2025-12 개편: OKLCH로 같은 단계 같은 밝기, 다크 모드 대비 강화, 시맨틱 이름 Target-Role-Variant(fill-brand, button-fill-primary), 레벨 Base Semantic Component, Token Studio → Style Dictionary, 테마는 Brand 토큰만 덮어씀
- 타이포: t1 30/40, t2 26/35, t3 22/31, t4 20/29, t5 17/25.5(일반 본문), t6 15/22.5, t7 13/19.5 + 보조 st1~st13. 굵기 Regular Medium Semibold Bold. px 금지, iOS는 단계표(t5 17→39), Android는 배율과 토큰별 상한
- Toss Product Sans: 숫자 고정폭과 가변폭 두 벌. 큰 수나 바뀌는 수는 고정폭
- 375px 기준 디자인

## 컴포넌트 값
- Button: xlarge 56 r16 패딩 28, large 48 r14, medium 38 r10, small 32 r8. color primary danger light dark, variant fill weak, display inline block full, loading은 너비 유지
- ListRow: left(Asset) contents(Texts) right(Texts IconButton Switch Badge, withArrow). 타입 이름 [Right]{줄 수}RowType{A~F}, 2RowTypeA는 t5 Bold + t6 Regular. verticalPadding 8/12/16/24, horizontalPadding 20/24. border indented. shine blink로 새 항목 강조. ListRow.Loader
- Top: title subtitle upper lower right, upperGap lowerGap 24
- BottomCTA Single Double, FixedBottomCTA, hideOnScroll, topAccessory, 그라데이션 배경, safe area 없으면 20px, 키보드 위 고정
- BottomSheet: header headerDescription children cta, hasTextField, expand
- AlertDialog(버튼 1) ConfirmDialog(버튼 2), 제목 t4 Bold, 왼쪽 버튼 "닫기"
- Toast: top bottom, 3초(버튼 있으면 5초), 버튼은 bottom만, higherThanCTA, aria-live polite
- Badge: fill weak × xsmall~large × 색 이름(blue teal green red yellow elephant)
- Tab: 최대 4개(fluid false), redBean 점. 하단 탭바 2~5개
- TextField: box line big hero, labelOption appear sustain, format.transform(금액 쉼표)
- Skeleton pattern(amountTopList 등), Result(figure title description button)
- Menu: 바텀시트보다 누른 자리에서 펼치는 메뉴가 Android 클릭률 10% 높음

## 패턴
- 화면 공식: Navigation → Top → ListRow → (Fixed)BottomCTA
- CTA: 누른 결과 예측 가능, 화면 설명 반복 금지
- 다크패턴 금지: 진입 즉시 동의 시트, 뒤로 가기 차단 시트, 나갈 선택지 없는 CTA
- 그래픽 한 화면 하나, 오류 아닌 곳에 느낌표 금지
- 문서 구성: 한 줄 정의, 이해하기, 사용법, 접근성 표, 인터페이스 표
- 기계 판독: llms.txt, llms-full.txt, GitBook MCP
