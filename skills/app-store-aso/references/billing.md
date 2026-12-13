# 유료 앱과 인앱 결제 운영 점검

## 읽기 전용 범위와 내부 결재

- 결제는 고객의 구매·청구이고 결재는 조직이 특정 변경을 승인한 기록이다. 고객의 구매 동의, 스토어 심사 승인, 사내 결재를 따로 확인한다.
- 사용자에게 허용된 범위에서 비식별 설정 상태, 집계 보고서, 모의 테스트 결과만 읽는다. 자격증명, 개인 정보, 실제 주문 데이터·영수증·거래 원문, 계좌·세금 서류를 요청하거나 저장하지 않는다. 원문만 있으면 확인을 멈추고 집계 근거가 없다고 적는다.
- 실제 구매, 재청구, 환불, 해지, 이용권 변경, 테스트 실행, 설정 저장, 계약 동의, 계좌·세금 제출은 수행하지 않는다. 법률·세무·금융 판단은 담당자에게 맡긴다.
- [Play 권한](https://support.google.com/googleplay/android-developer/answer/9844686)과 결제 센터 권한, [Apple 역할](https://developer.apple.com/help/app-store-connect/reference/account-management/role-permissions)을 대조한다. 상품 편집, 주문 관리, 재무 조회, 계약·은행 변경 주체를 구분한다. 조회 권한이 없으면 ‘미확인’으로 남긴다.
- 변경 제안에는 대상 스토어·상품 유형·지역, 변경 전후 조건, 시행 시각과 시간대, 기존 고객 영향, 복구 가능성, 승인 역할과 근거 문서 버전을 적는다. 결재 범위가 다르거나 만료됐으면 ‘승인 근거 부족’으로 표시한다. 승인 기록이 있어도 이 점검은 읽기 전용이다.

## 판매 가능 여부

1. 앱 자체의 다운로드 가격과 앱 안에서 추가로 구매하는 상품을 나눈다. 둘 다 무료이고 유료 혜택이 없다는 근거가 있으면 관련 항목만 ‘해당 없음’으로 둔다. 신규 판매 중단 뒤에도 기존 이용권과 미지급 정산은 확인한다.
2. [Play 앱 가격](https://support.google.com/googleplay/android-developer/answer/6334373)은 유료·무료 이력부터 확인한다. 이미 무료로 제공한 앱은 같은 패키지에서 유료 전환할 수 없다. [Apple 앱 가격](https://developer.apple.com/help/app-store-connect/manage-app-pricing/set-a-price/)은 기준 국가·지역과 자동 환산, 수동 가격, 예약 변경을 구분한다.
3. 앱과 상품이 모두 판매되는 지역에서 스토어 통화, 세금 표시 방식, 적용 기간, 구매 화면의 현지 가격·청구 주기·제공량·자동 갱신·해지 안내를 대조한다. 지역 제한이나 유료 조건이 있으면 스토어 설명과 스크린샷의 무료·할인 문구도 점검한다.
4. [Play 일회성 상품](https://support.google.com/googleplay/android-developer/answer/16430488)은 상품별 구매·대여 옵션, 수량, 이용 기한, 할인과 예약 구매의 적용 기간을 확인한다. [구독](https://support.google.com/googleplay/android-developer/answer/12154973)은 기본 요금제의 자동 갱신·선불·분할 납부, 약정 기간과 혜택별 활성 상태를 각각 확인한다.
5. [Apple 상품 유형](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-types)은 소모품, 비소모품, 자동 갱신 구독, 비갱신 구독으로 구분한다. [자동 갱신 구독](https://developer.apple.com/app-store/subscriptions/)은 그룹·등급, 상향·하향·동급 변경 시점, 가족 공유 적용 여부를 확인한다.
6. 체험·할인은 신규·기존·이탈 고객별 자격, 이전 사용 이력, 대상 국가, 시작·종료일, 중복 적용, 할인 단계와 종료 후 정상가를 대조한다. Play 기본 요금제와 혜택의 지역 차이, Apple 그룹별 첫 구독 혜택·프로모션·재가입 혜택·코드 조건을 구분한다. 자격 밖에선 정상가가 명확해야 한다.
7. 가격 인상 시 [Play 기존 가입자](https://support.google.com/googleplay/android-developer/answer/140504)와 [Apple 기존 가입자](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/)의 종전 가격 유지, 사전 안내·동의 조건, 미동의 시 갱신 결과를 국가와 가입 시기별로 확인한다.
8. Play에서 조회되지 않으면 앱 배포 트랙·국가, 상품 및 판매 옵션·기본 요금제 활성화, 혜택 자격, 앱과 카탈로그 매핑을 차례로 대조한다. 혜택만 보이지 않으면 기본 가격의 판매 가능 여부를 따로 기록한다.
9. [Apple 상품 상태](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-statuses)가 메타데이터 누락이면 현지화·가격·심사 스크린샷, 제출 준비·심사 중이면 제출 이력, 반려면 심사 사유, 승인 후 미노출이면 판매 지역·계약·앱 출시 여부를 확인한다. [유형별 최초 제출](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase)은 새 앱 버전에 포함됐는지 본다.

## 거래와 이용권 상태

| 관찰한 상태 | 기대 동작과 불일치 판정 |
| --- | --- |
| 구매 대기·보호자 승인 대기·사용자 취소·검증 실패 | 신규 이용권을 부여하지 않는다. 이전에 유효한 이용권은 독립적으로 평가한다. 결과 불명은 중복 청구 없이 스토어의 최종 상태와 대조됐는지 본다. |
| [Play 구매 완료](https://developer.android.com/google/play/billing/lifecycle/one-time) | `PURCHASED` 전환과 검증 후 수량만큼 한 번 지급됐는지 본다. 소모품은 소비 처리와 재구매, 비소모품은 구매 확인과 중복 구매 방지를 확인한다. 대여는 기한을 적용한다. |
| [Play 구매 확인](https://developer.android.com/google/play/billing/lifecycle/subscriptions) | 일회성 구매와 신규 구독은 일반적으로 구매 완료 후 3일 안에 확인돼야 한다. 소모품 소비 처리는 구매 확인을 겸한다. 자동 갱신과 달리 선불 충전도 확인 대상이며 1주 미만 선불은 기간의 절반이 기한이다. 미확인은 자동 환불·회수 위험으로 표시한다. |
| [Apple 거래 완료](https://developer.apple.com/documentation/storekit/finishing-a-transaction) | 검증된 거래의 지급 기록이 남은 뒤 `finish()`가 처리됐는지 본다. 재실행·다른 기기·앱 외부 구매에서 미완료 거래가 다시 전달돼도 지급은 한 번이어야 한다. |
| 재설치·기기 변경 | [Play 보유 구매](https://developer.android.com/google/play/billing/integrate)와 [Apple 현재 이용권](https://developer.apple.com/documentation/storekit/transaction/currententitlements)을 기준으로 비소모품과 유효 구독의 복원 경로를 확인한다. 사용한 소모품은 다시 지급하지 않는다. Apple 비갱신 구독은 별도 만료일도 대조한다. |
| 갱신·변경·해지 예약 | 새 만료일과 이용 등급, 비례 조정, 약정 잔여 기간, 다음 청구 여부를 대조한다. 자동 갱신을 꺼도 유효 기간이 남았다면 해지 예약만으로 즉시 회수하지 않는다. |
| 결제 실패·재시도 | Play 유예와 [Apple 청구 유예](https://developer.apple.com/help/app-store-connect/manage-subscriptions/enable-billing-grace-period-for-auto-renewable-subscriptions/) 중에는 이용이 계속된다. Play 계정 보류·일시중지 발효 또는 Apple 유예 없는 재시도·유예 종료 시 해당 이용권의 중단을 확인한다. 회복되면 새 유효 기간에 맞춰 복구돼야 한다. |
| 만료·환불·회수 | [Play 환불](https://support.google.com/googleplay/android-developer/answer/2741495)의 전액·부분·수량 환불, 회수 여부, 지불 거절을 구분한다. [Apple 알림](https://developer.apple.com/documentation/appstoreservernotifications/notificationtype)의 환불 요청·거절·승인·환불 취소·공유 철회를 나눈다. 최종 권리 상태와 잔여 수량을 대조하고 다른 유효 이용권은 보존돼야 한다. |

## 서버 알림과 테스트 증거

- [Play 실시간 개발자 알림](https://developer.android.com/google/play/billing/rtdn-reference)은 상태 변경 신호다. 일회성 상품·구독·무효 구매별 수신 범위와 Developer API 최신 상태를 반영한 결과를 집계로 대조한다.
- [Apple 서버 알림 V2](https://developer.apple.com/documentation/appstoreservernotifications/responding-to-app-store-server-notifications)는 운영·샌드박스 분리, 검증 성공, 처리 결과와 응답, 전송 실패·재시도, [누락 알림 이력](https://developer.apple.com/documentation/appstoreserverapi/get-notification-history)과 거래·구독 상태의 대조 결과를 확인한다.
- 양쪽 모두 알림 중복·역순·지연·누락, 앱 종료, 서버 장애 이후 동일 거래의 중복 지급·회수가 없고 최신 상태로 수렴하는지 본다. 스토어의 청구 재시도, 알림 재전송, 앱의 조회 재시도를 분리한다. 수동 재전송은 하지 않는다.
- [Play 라이선스 테스터·Billing Lab](https://developer.android.com/google/play/billing/test)과 [Apple 샌드박스·TestFlight](https://developer.apple.com/help/app-store-connect/test-in-app-purchases/overview-of-testing-in-sandbox/)의 기존 기록에서 빌드·환경·국가·모의 결제 여부를 확인한다. Play 테스트 트랙만으로 모의 결제를 단정하지 않는다.
- 성공·거절·대기 후 완료와 취소·중복 전달·오프라인 복귀·재설치·구독 전환·체험 종료·해지·만료·유예·보류·회복·환불·복원을 상품별로 대조한다. 증거가 없으면 ‘NOT RUN’과 사유를 적고 가속 갱신 결과를 운영 시간으로 환산하지 않는다.

## 계약·정산·이상 징후

- Play에서는 판매자 결제 프로필과 판매 가능 국가, 계약·본인 확인, [은행 검증](https://support.google.com/googleplay/android-developer/answer/7161378)과 [세금 정보](https://support.google.com/googleplay/android-developer/answer/7163598)의 완료·대기·보류 상태만 본다. 결제 센터 권한이나 증빙이 없으면 미확인으로 둔다.
- Apple에서는 Account Holder가 담당하는 [Paid Apps Agreement](https://developer.apple.com/help/app-store-connect/manage-agreements/sign-and-update-agreements/)의 유효 상태, 갱신 요청, [은행 승인](https://developer.apple.com/help/app-store-connect/manage-banking-information/enter-banking-information)과 [세금 서류 상태](https://developer.apple.com/help/app-store-connect/manage-tax-information/provide-tax-information)를 구분한다. 계약·서류 미완료 시 영향받는 판매·지급 범위를 기록한다.
- Play는 [예상 매출과 월별 수익 보고서](https://support.google.com/googleplay/android-developer/answer/6135870)를 [지급 보고서](https://support.google.com/googleplay/android-developer/answer/2482017)와 구분한다. Apple은 [Sales and Trends](https://developer.apple.com/help/app-store-connect/measure-app-performance/view-units-proceeds-sales-and-pre-orders)의 추정치와 회계월별 [재무 보고서](https://developer.apple.com/help/app-store-connect/getting-paid/download-financial-reports/), [지급 상태](https://developer.apple.com/help/app-store-connect/getting-paid/view-payments-and-proceeds/)를 나눠 본다.
- 같은 기간·시간대·지역·통화·상품 유형으로 집계를 맞춘다. 총판매액에서 세금, 수수료, 환불·지불 거절, 조정액, 환차, 원천징수, 전월 이월을 보고서 정의에 따라 대조한다. 이미 차감된 항목은 중복 차감하지 않는다. 지급 대기·반송은 지급 기준액, 지급 일정, 보류 사유와 분리해 보고한다.
- 이전 동기간 대비 구매 성공률, 결제 완료 후 미지급·중복 지급, 복원 실패, 갱신 실패·회복률, 해지·환불률, 알림 지연, 정산 차액을 비교한다. 분모와 표본 수, 집계 지연, 출시·가격 변경 시점을 적고 근거 없는 경보 기준은 만들지 않는다.
- 중복 청구 의심·유료 접근 불가·지급 중단은 영향 범위와 확인 시각을 우선 보고한다. 거래 처리 문제는 개발·운영, 카탈로그·심사는 스토어 담당, 계약·정산은 권한 있는 계약·재무 담당에게 넘긴다. 관찰 사실, 추정 원인, 미확인 사항, 다음 읽기 전용 확인을 구분한다.
