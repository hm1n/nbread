# 디자인 퓨샷 자료를 AI 디자인 에이전트용으로 포장하는 방법

조사일 2026-11-27. [공식]은 제작사나 표준 단체 1차 문서, [2차]는 블로그, 논문, 커뮤니티.

## 1. 포맷 비교

- Google Stitch DESIGN.md [공식] https://raw.githubusercontent.com/google-labs-code/design.md/main/docs/spec.md
  YAML front matter 토큰(version, name, description, omitted, colors, typography, rounded, spacing, motion, components)과 마크다운 본문. 섹션 순서 고정: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. linter가 중복 키, 깨진 참조, WCAG 대비 검사. 예시는 코드 블록뿐, 이미지 규칙과 길이 제한 없음.
- VoltAgent awesome-design-md [2차] https://github.com/VoltAgent/awesome-design-md
  약 75개 브랜드, MIT. 핀테크 revolut, wise, stripe, mercury, coinbase. 한국 앱 없음. 실제 파일은 Google 스펙 형식. Wise 24.6KB 544줄, Revolut 32KB, 약 6천~9천 토큰. 텍스트만. getdesign.md는 `npx getdesign add <brand>` CLI, 유료 기능과 MCP 미확인.
- Vercel Web Interface Guidelines [공식] https://github.com/vercel-labs/web-interface-guidelines
  품질 바닥선 규칙 약 130개, 약 3천 단어, 숫자 기준 포함. 생성은 AGENTS.md, 리뷰는 web-design-guidelines 스킬. 생성용과 리뷰용을 같은 규칙에서 뽑는 예.
- Anthropic frontend-design 스킬 [공식] https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design , https://www.claude.com/blog/improving-frontend-design-through-skills
  약 1,500단어, 원칙과 AI 기본값 5가지 금지 목록. 계획(색 4~6개, 서체, ASCII) 후 검토 후 코드. 방향이 없으면 흔한 패턴으로 몰림. 필요할 때만 불러옴. 중간 추상화 수준. 정량 근거 없음.
- W3C Design Tokens 2025.10 [공식] https://www.designtokens.org/tr/2025.10/
  첫 안정판, JSON $value $type. 원칙이나 예시 자리 없음. 코드와 Figma 토큰 교환용.

공통점: 실제 화면 이미지를 퓨샷으로 넣는 규칙은 어느 포맷에도 없음.

## 2. 퓨샷이 잘 되는 조건

Anthropic 가이드 [공식] https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices , https://platform.claude.com/docs/en/build-with-claude/vision
- 예시는 관련 있고 다양하게, `<example>` 태그, 3~5개
- 이미지는 질문 앞, `Image 1:` 라벨
- 이미지 토큰 ⌈가로/28⌉ × ⌈세로/28⌉: 1170×2532 약 3,822, 390×844 약 434, 392×696 약 350
- 200px 미만이나 저품질 이미지는 오독 가능

Anthropic harness 실험 https://www.anthropic.com/engineering/harness-design-long-running-apps
- 생성과 평가 분리, 기준 4개(Design quality, Originality, Craft, Functionality), 앞의 둘 가중
- 점수 내역이 적힌 예시로 평가자 보정
- 에이전트는 자기 작업에 후함
- "museum quality" 같은 문구가 결과를 한 방향으로 몰았음
- 레퍼런스 이미지 사용과 베낌 문제는 언급 없음

연구 [2차]
- UICrit https://arxiv.org/abs/2407.08850 입력과 비슷한 예시 선택과 좌표 눈금 스크린샷으로 피드백 품질 55% 개선, 전문가 수준엔 못 미침
- SpecifyUI https://arxiv.org/html/2509.07334v1 스크린샷을 JSON 스펙(레이아웃, 색 역할, 모양, 컴포넌트 역할)으로 바꿔 생성, 프롬프트만보다 의도 반영 우수(MSE 57.4→45.1). 스크린샷만 올리면 요소 누락과 왜곡
- UI Remix https://arxiv.org/html/2601.18759v2 단일 예시 의존 시 design fixation 위험, 목표 달성은 개선, 미적 품질 차이 없음
- design fixation https://arxiv.org/pdf/2403.11164 예시를 보면 특징을 따라 하고 독창성 감소
- 부정 예시 https://ojs.aaai.org/index.php/AAAI/article/view/29760/31308 좋은 예와 피할 예를 짝지으면 일반 퓨샷보다 나음. 텍스트 과제라 UI 적용은 미확인

실무자 [2차]
- https://dev.to/uypoko/sometimes-a-designmd-is-not-enough-48l2 정적 파일은 모션을 못 담음, 레퍼런스 동작을 노트로 변환, 원본 에셋 대신 원칙만
- https://www.salesforce.com/blog/coding-agents-product-design/ 에이전트는 겉모양은 따라 하지만 이유를 모름

형태별 쓰임
| 형태 | 강점 | 약점 | 쓰임 |
|---|---|---|---|
| 이미지 | 위계, 밀도, 여백 리듬 | 비쌈, 베끼기 쉬움, 모션 없음 | 카드에 1장, 필요할 때만 |
| 텍스트 | 이유, 상태, 카피 | 시각적 감 약함 | 카드 본문 중심 |
| ASCII | 구조와 순서 | 미적 정보 없음 | 카드마다 하나 |
| 토큰 | 정확한 값 | 남의 값은 브랜드 복제 | 엔빵 자체 값만 |
| 부정 예시 | 경계선 | 많으면 회피만 함 | 원칙마다 0~1장 |

베낌 방지
1. 카드는 원칙의 증거, 정답 화면 아님
2. 원칙 하나에 서로 다른 앱 예시 2개 이상
3. 카드마다 가져올 것과 가져오지 말 것(브랜드 색, 서체, 문구 제외)
4. 디자이너는 원칙과 ASCII로 계획한 뒤 이미지 봄
5. 리뷰어는 레퍼런스 이미지를 베낌 검사 때만 봄
6. "토스처럼" 대신 눈으로 확인 가능한 행동으로

수량: 라이브러리 20~40장, 한 작업에 카드 3~5장과 이미지 2~3장 (에이전트 판단)

## 3. 화면 수집

법률 자문 아님. 저작권법 제35조의5 공정이용은 목적, 종류, 비중, 시장 영향으로 판단. 앱 캡처 판례 못 찾음.

| 출처 | 접근 | 약관 | 자동 조회 |
|---|---|---|---|
| Mobbin https://mobbin.com/terms | 다운로드와 MCP는 Pro 이상 유료 | 상업적 이용, AI 학습과 평가, 파생물, 별도 저장소 금지 | 공식 MCP https://api.mobbin.com/mcp , image_url 30일 만료, 크레딧 미확인 |
| Page Flows https://pageflows.com/terms/ | 유료, 가격 미확인 | Fair Use, AI 조항 없음 | API MCP 미확인 |
| Screenlane | pageflows.com으로 301 | Page Flows 따름 추정 | 별도 사용 어려움 |
| App Store https://performance-partners.apple.com/search-api | 로그인 불필요, 토스로 392×696 URL 6개 받음 | 홍보 목적, 분당 약 20회 | 가능, 마케팅 이미지라 실제 UI와 다름 |
| 직접 캡처 | 본인 기기 | 내부 연구용 가장 깔끔, 개인정보 가림 | 수동, 금융 앱 캡처 차단 여부 미확인 |

추천: 직접 캡처 기본, 흐름 단위는 Mobbin MCP로 찾고 카드엔 링크와 메모만, 이미지는 커밋 안 함.

## 4. 추천 포맷

```
design/
  DESIGN.md            # 엔빵 자체 토큰, Google 스펙
  PRINCIPLES.md        # 원칙 10~15개, 약 2천 토큰, 두 에이전트 항상 읽음
  references/
    INDEX.md           # 카드 한 줄 목록, 항상 읽음
    cards/fs-001-*.md  # 긍정
    cards/ng-001-*.md  # 부정
    img/fs-001.webp    # 폭 390px, gitignore
  review/RUBRIC.md     # 채점 끝난 예시 2~3개
```

원칙 항목: id와 제목, 원칙, 왜, 근거 카드, Do, Don't, 리뷰 질문, 우선순위. 리뷰 질문이 리뷰어 체크리스트가 됨.

INDEX 열: id, 패턴, 극성(+/-), 원칙, 엔빵 화면, 태그.

카드 front matter: id, pattern, polarity, principles, applies_to, source(app, screen, captured, method own-device|mobbin|appstore, url, note), image, image_needed_for, tags.
카드 본문: 한 줄 요약, ASCII 구조, 왜 좋은가(관찰 → 원칙), 가져올 것, 가져오지 말 것, 엔빵에 옮길 때, 리뷰어 확인 항목. 부정 카드는 "왜 문제인가"와 "고친다면".

예시 카드 fs-001 "확인 필요 항목을 목록 위에 분리": 상단에 월 합계, "확인이 필요해요 2" 영역에 항목마다 애매한 이유 한 문장과 버튼 하나, 아래에 "자동 확인됨 5" 접힘. 가져올 것은 할 일과 끝난 일 분리, 항목당 이유와 행동 하나, 완료 접힘. 가져오지 말 것은 원본 색, 서체, 아이콘, 문구, 모서리와 그림자 수치. 엔빵 적용은 후보 멤버 2~3명 버튼, 처리 시 아래로 내려가는 짧은 모션, 0건이면 "모두 확인됐어요". 리뷰 항목은 처리 건수 첫 화면 노출, 이유 한 문장, 항목당 버튼 하나, 색만으로 상태 구분 금지, 레퍼런스 색 문구 아이콘 그대로 사용 금지.

읽기 규칙
| 단계 | 디자이너 | 리뷰어 |
|---|---|---|
| 항상 | DESIGN.md 요약, PRINCIPLES, INDEX | PRINCIPLES, RUBRIC |
| 계획 | 카드 3~5장 텍스트, ASCII와 원칙 ID로 계획 | 원칙 ID 인용 확인 |
| 필요할 때 | 이미지 2~3장 | 결과 스크린샷 기본, 레퍼런스 이미지는 베낌 검사 때만 |
| 출력 | 화면과 따른 원칙 ID | 원칙별 통과 여부, 베낌 의심 |

토큰: 항상 읽기 약 3천, 카드 5장 약 3천, 이미지 2장 약 900, 작업당 약 7천. Skills 문서도 SKILL.md 500줄 이하와 큰 자료 분리를 권함 https://code.claude.com/docs/en/skills

## 5. 미확인

getdesign.md 유료 기능과 MCP, Mobbin MCP 크레딧, Page Flows 가격과 API, 금융 앱 캡처 차단, UI 생성에서 이미지 대 텍스트 예시 직접 비교 연구, UI 분야 부정 예시 효과.
