# Google Play와 App Store 운영 점검

조회 결과, 권고 조치, 실제 실행 결과를 분리한다. 콘솔 접근 권한만으로 배포·중단·공지 발송·알림 수신자 변경을 진행하지 않는다. 반복 점검이나 자동 조치는 요청받은 범위에서만 설정하며 대상, 주기, 통보 조건과 종료 조건을 기록한다.

## 범위와 정책 공지

- [ ] 스토어별 개발자, 앱 ID와 패키지 또는 번들 ID, 플랫폼, 국가, 버전·빌드, 트랙, 담당자와 권한 만료를 확인한다. 기존 변경과 미처리 심사 요청을 구분한다.
- [ ] [Play 정책 상태](https://support.google.com/googleplay/android-developer/answer/9842754?hl=ko), [Apple 적용 예정 요건](https://developer.apple.com/news/upcoming-requirements/)과 [심사 상태](https://developer.apple.com/help/app-review/after-submitting-for-review/review-status/)에서 적용일, 영향받는 앱과 지역, 차단 범위, 시정 기한과 시간대를 기록한다.
- [ ] 공지마다 근거 조항, 해당 화면·SDK·선언, 조치 담당자, 회신·이의 제기 여부와 다음 확인일을 연결한다. 개인정보, 계정 삭제, 광고·연령, 권한, 콘텐츠 권리와 지역별 요건은 변경 기능과 대조한다.
- [ ] 오류 알림 수신자와 실제 대응 담당자, 대체 담당자, 확인 기한을 구분한다. 수신 여부가 확인되지 않은 경로는 미확인으로 남긴다.

## 배포 전후

- [ ] 직전 안정 버전의 동일 기간·요일을 기준으로 장애율, 주요 기능 성공률, 활성 규모를 기록한다. 단계별 최소 표본과 관찰 시간, 확대·보류 조건, 중단 결정권자를 정한다. 팀 기준이 없으면 임의의 임계값을 만들지 않는다.
- [ ] Google Play는 서명, 앱 무결성 공지, 대상 API, 기기 제외, 내부·비공개·공개 테스트와 운영 트랙 간 버전 차이, [사전 출시 보고서](https://support.google.com/googleplay/android-developer/answer/9844487?hl=ko)를 확인한다.
- [ ] Apple은 빌드 처리 결과, 심사에 연결된 빌드와 인앱 구입, 수출 규정 응답, TestFlight의 충돌·피드백과 해결 여부를 확인한다.
- [ ] 신규 설치와 이전 버전 업데이트를 각각 시험한다. 첫 실행, 로그인, 저장 데이터 유지, 핵심 작업과 오류 복구를 확인한다. 심사용 접근 절차, 연락 경로와 언어별 변경 사항도 점검한다.
- [ ] 제출 직전 대상 목록을 대조한다. [Play 관리형 게시](https://support.google.com/googleplay/android-developer/answer/9859654?hl=ko)와 Apple 자동·수동 출시, 예약 시각·시간대, 배포 지역과 출시 비율을 기록한다.
- [ ] 심사 승인, 게시 명령, 실제 공개를 따로 기록한다. 대상 지역에서 공개 페이지, 버전, 설치 가능 여부를 확인한 뒤 실기기에서 설치·업데이트와 첫 실행 결과를 남긴다.

## 단계적 출시와 중단 판단

- [ ] [Google Play 단계적 출시](https://support.google.com/googleplay/android-developer/answer/6346149?hl=ko)는 업데이트에 사용한다. 출시 비율은 수동으로 확대한다. 중지하면 추가 배포가 멈추며 이미 받은 사용자는 해당 버전을 유지한다.
- [ ] [Apple 단계적 출시](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases/)는 자동 업데이트 대상이 7일간 1→2→5→10→20→50→100%로 늘어난다. 일시 정지는 누적 30일까지 가능하며 직접 다운로드는 계속 가능하다.
- [ ] 단계마다 설정 비율과 실제 새 버전 이용자 수, 장애 영향, 데이터 지연을 대조한다. 표본이 부족하면 확대 판단을 보류한다. Apple은 다음 자동 확대 전에 일시 정지가 필요한지와 결정 기한을 표시한다.
- [ ] 데이터 손실, 실행 불가, 결제 중복 같은 중대한 사례가 확인되면 전체 평균이 낮아도 중단 검토를 우선한다. 대상 버전, 영향 범위, 재현 근거, 임시 대안과 수정 계획을 제시한다.
- [ ] 승인된 조치만 실행하고 콘솔을 다시 열어 상태를 확인한다. 이미 설치된 빌드는 별도 복구가 필요하다. 수정 빌드의 업데이트 경로와 영향받은 기기에서 재검증한 뒤 재개 여부를 판단한다.

## 오류 분석과 대응

- [ ] [Android vitals](https://support.google.com/googleplay/android-developer/answer/9844486?hl=ko)에서 사용자 인지 충돌률과 ANR 발생률, 플랫폼 경고, 새 오류 그룹을 확인한다. 버전·기기 모델·OS별 영향 사용자 수와 분모를 함께 본다.
- [ ] [App Store Connect 분석](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions)과 [Xcode Organizer](https://developer.apple.com/documentation/xcode/analyzing-the-performance-of-your-shipping-app)에서 충돌, 멈춤, 실행 시간, 메모리와 에너지 사용을 확인한다. 진단 공유 표본과 전체 설치 수를 구분한다.
- [ ] 두 플랫폼 모두 시작 지연, 메모리 부족 종료, 배터리·네트워크 사용의 변화를 직전 안정 버전과 같은 기기 조건에서 비교한다. 전체 평균과 특정 기기군의 회귀를 함께 기록한다.
- [ ] 발생 시각과 시간대, 빌드, OS, 재현 순서, 기대·실제 동작, 영향 사용자 수, 식별 정보를 제거한 진단 자료를 한 이슈에 모은다. 해당 빌드의 매핑 파일 또는 dSYM을 사용해 오류 위치를 확인한다.
- [ ] 재현 여부, 원인 가설, 확인된 원인과 처리 상태를 분리한다. 수정 후 동일 조건의 재현 결과와 새 버전의 관찰 기간·발생률을 남긴다. [리뷰·지원](reviews.md)과 [결제·정산](billing.md) 절차는 각각 연결한다.

## 통계·획득·유지·실험

- [ ] [Play 등록정보 실적](https://support.google.com/googleplay/android-developer/answer/9859173?hl=ko)에서 노출·방문과 설치·열기·사전 등록 클릭을 나눠 본다. 실제 사용자·기기 획득은 사용자 늘리기 개요에서 별도로 확인한다.
- [ ] [Apple 지표 정의](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions)에 따라 노출, 제품 페이지 조회, 첫 다운로드와 재다운로드를 분리한다. 스토어 전환율은 고유 기기 노출 대비 총 다운로드와 사전 주문을 기준으로 한다.
- [ ] 같은 기간과 시간대에서 보고서에서 제공하는 국가·언어·기기·버전·유입 경로별로 비교한다. 제공되는 검색어, 맞춤 페이지, 캠페인, 프로모션·이벤트와 추천 노출 시점을 표시한다. 서로 다른 분모의 전환율은 합산하지 않는다.
- [ ] 첫 실행과 활성 사용자·기기를 구분한다. [설치 시점별 유지율](https://developer.apple.com/help/app-store-connect-analytics/engagement/app-retention/)은 같은 관찰 기간을 채운 집단의 1일·7일·30일 재방문을 비교한다. 비활성, 삭제, 구독 해지는 별도로 집계한다.
- [ ] [Play 등록정보 실험](https://support.google.com/googleplay/android-developer/answer/12053285?hl=ko)과 [Apple 제품 페이지 최적화](https://developer.apple.com/help/app-store-connect-analytics/acquisition/product-page-optimization/)에서 가설, 원본·대안, 대상, 유입 비율, 목표 지표와 판정 기준을 기록한다.
- [ ] 표본과 콘솔의 신뢰도·추정 범위, 동시 배포와 광고 영향을 확인한다. 데이터가 부족하면 판정을 유보한다. 결과 확인과 우수안 적용을 구분한다.

## 작업 인계

- [ ] 앱·스토어별로 확인 시각과 시간대, 근거 화면 또는 보고서, 버전·지역, 기준값과 현재값, 분모, 데이터 지연을 남긴다. 미제공 지표는 0으로 채우지 않는다.
- [ ] 관측 사실, 권고와 승인 범위, 실행한 변경, 재확인 결과, 남은 위험, 담당자와 다음 판단 시점을 적는다. 실행하지 않은 검증에는 사유를 붙이고 공유 자료에서 민감 정보를 제외한다.
