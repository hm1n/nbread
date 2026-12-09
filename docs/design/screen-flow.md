# 화면 이동 흐름

이슈 #1에서 정한 화면 목록을 기준으로 화면 사이의 이동을 정리해요.

## 전체 화면 지도

- 네모는 화면이에요.
- 둥근 칸은 바텀시트, 육각형은 모달이에요.
- 점선 칸은 엔빵 밖의 앱이나 OS 화면이에요.
- 점선 화살표는 조건이 있을 때만 이동하는 길이에요.

```mermaid
flowchart TB
  %% 진입
  PUSH{{푸시 알림}}:::external

  %% 메인
  subgraph MAIN[메인]
    HOME[1 홈]
    NOTI[10 알림 목록]
  end

  %% 그룹과 정산
  subgraph GROUP[그룹과 정산]
    GDETAIL[2 그룹 상세 및 정산]
    MEMBER[3 그룹원 등록 및 편집]
    REQUEST[8 납부 요청 메시지]
  end

  %% 거래 확인
  subgraph TX[거래 확인]
    PENDING[6 확인 대기]
    TXDETAIL[7 거래 및 처리 상세]
    S_PICK([정산 대상 선택]):::sheet
    S_EDIT([정산 수정]):::sheet
    M_CANCEL{{정산 취소 확인}}:::modal
    M_EXCLUDE{{거래 제외 확인}}:::modal
  end

  %% 자동화
  subgraph AUTO[자동화]
    SETUP[4 자동화 설정]
    IOS[5 iOS 단축어 설정]
    STATUS[9 자동화 상태]
  end

  %% 외부
  OS_PERM[Android 알림 접근 설정]:::external
  SHORTCUT[iOS 단축어 앱]:::external
  KAKAO[카카오톡 공유]:::external

  %% 어디서든
  OFFLINE[11 연결 오류]

  %% 메인에서 이동
  HOME --> GDETAIL
  HOME --> PENDING
  HOME --> STATUS
  HOME --> NOTI
  HOME -. 자동화를 켜지 않았을 때 .-> SETUP

  PUSH --> PENDING
  PUSH --> TXDETAIL
  NOTI --> PENDING
  NOTI --> TXDETAIL

  %% 그룹과 정산
  GDETAIL --> MEMBER
  GDETAIL --> REQUEST
  GDETAIL -- 반영된 납부 --> TXDETAIL
  GDETAIL -- 수동 정산 --> S_EDIT
  REQUEST --> KAKAO

  %% 거래 확인
  PENDING -- 추천 확정 --> PENDING
  PENDING -- 다른 정산 선택 --> S_PICK
  PENDING -- 제외 --> M_EXCLUDE
  PENDING --> TXDETAIL
  TXDETAIL -- 반영 취소 --> M_CANCEL
  M_CANCEL -- 다시 연결 --> S_PICK
  M_CANCEL -- 직접 수정 --> S_EDIT
  TXDETAIL -. 확인 대기 거래일 때 .-> S_PICK

  %% 자동화
  SETUP -. Android .-> OS_PERM
  SETUP -. iOS .-> IOS
  IOS --> SHORTCUT
  SETUP -- 테스트 전송 성공 --> STATUS
  IOS -- 테스트 전송 성공 --> STATUS
  STATUS -- 권한 해제나 전송 실패 --> SETUP
  STATUS -. iOS 재설정 .-> IOS
  STATUS --> PENDING

  %% 연결 오류
  OFFLINE -. 다시 연결되면 이전 화면 .-> HOME

  classDef sheet fill:#eef6ff,stroke:#5b8def
  classDef modal fill:#fff4e5,stroke:#e8a33d
  classDef external fill:#f5f5f5,stroke:#999,stroke-dasharray:4 3,color:#555
```

## 확인이 필요한 점

- 홈에서 바로 갈 수 있는 곳을 하단 탭으로 둘지 정해야 해요. 후보는 홈, 확인 대기, 알림 목록, 자동화 상태예요.
- 연결 오류는 어느 화면에서든 뜰 수 있어서 화살표를 하나만 그렸어요.
