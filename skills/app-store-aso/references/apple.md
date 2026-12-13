# Apple App Store 최적화 체크리스트

## 대상과 편집 범위

- [ ] App Store Connect의 Apps에서 대상 앱을 열고 Apple ID, 번들 ID, 플랫폼, 공개 버전과 작업 버전, 상태, 기본 언어를 대조한다. 현재 문구와 미디어 순서를 언어별로 기록한다. [앱 정보 조회](https://developer.apple.com/help/app-store-connect/create-an-app-record/view-and-edit-app-information/) · [공통 정보](https://developer.apple.com/help/app-store-connect/reference/app-information/app-and-compliance-information)
- [ ] [속성별 편집 조건](https://developer.apple.com/help/app-store-connect/reference/app-information/required-localizable-and-editable-properties/)과 [버전 상태](https://developer.apple.com/help/app-store-connect/reference/app-information/app-and-submission-statuses)를 함께 확인한다. 편집이 잠긴 항목은 다음 버전용 초안으로 둔다. 버전 생성, 심사 취소, 제출, 실험 시작, 공개는 각각 요청 범위에 포함된 경우에만 진행한다.

## 언어별 문구

| 필드 | 제한과 용도 |
| --- | --- |
| Name | 2~30자. 앱을 식별하는 이름. 첫 제출 후에는 새 버전 또는 이름 편집이 허용된 상태에서 변경한다. |
| Subtitle | 30자 이내. 이름 아래에 핵심 효용을 한 문장으로 보여 준다. 변경은 새 버전 제출에 맞춘다. |
| Keywords | 총 100바이트 이내. 각 검색어는 2자 초과. 쉼표 뒤 공백 없이 구분하고 구문 내부 공백은 유지한다. 앱명과 회사명 중복, 다른 앱과 회사 이름을 제외한다. |
| Description | 4,000자 이내의 일반 텍스트. 첫 문장에 사용 목적을 담고 줄바꿈으로 기능을 나눈다. HTML은 지원하지 않는다. |
| Promotional Text | 170자 이내. 설명 위에 표시할 최신 소식에 쓴다. 새 버전을 제출하지 않고 갱신할 수 있다. |

- [ ] 이름과 부제는 [앱 공통 정보](https://developer.apple.com/help/app-store-connect/reference/app-information/app-and-compliance-information), 설명과 키워드 등은 [플랫폼 버전 정보](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information)에서 확인한다. 공개 중인 버전의 설명·키워드 변경은 편집 가능한 버전에 반영한다.
- [ ] [제품 페이지 가이드](https://developer.apple.com/app-store/product-page/)의 키워드 안내는 100자, 플랫폼 버전 참조는 100바이트다. 쉼표까지 포함한 최종 문자열을 `new TextEncoder().encode(keywords).byteLength`로 사전 검사하고 콘솔에서도 확인한다.

## 현지화와 이미지

- [ ] [스토어별 지원 언어](https://developer.apple.com/help/app-store-connect/reference/app-information/app-store-localizations)와 기본 언어를 확인한다. [언어 추가](https://developer.apple.com/help/app-store-connect/manage-app-information/localize-app-information/) 시 설명과 키워드는 별도로 작성한다. 기본 언어에서 복사된 이름과 화면을 검수하고, 공통 정보와 각 플랫폼에 추가된 언어를 다시 확인한다.
- [ ] [스크린샷 규격표](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)에서 지원 기기별 필수 크기, 방향, 허용 해상도, 장수와 형식을 업로드 직전에 확인한다. iPhone과 iPad 등 지원 대상별로 기록한다.
- [ ] UI가 같으면 필수 최대 해상도 이미지의 자동 축소 결과를 확인한다. 레이아웃이나 화면 언어가 다르면 Media Manager에서 기기와 언어에 맞는 이미지를 지정한다. 승인된 기본 페이지의 일반 스크린샷 교체에는 새 버전이 필요하다. [업로드 조건](https://developer.apple.com/help/app-store-connect/manage-app-information/upload-app-previews-and-screenshots/)

## 실험과 맞춤 페이지

- [ ] [Product Page Optimization (PPO)](https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/overview-of-product-page-optimization)은 배포 가능 상태(Ready for Distribution)의 iOS·iPadOS 기본 페이지에서 아이콘, 스크린샷, 미리보기의 대안을 최대 3개까지 무작위 노출한다. 기준안 대비 전환율 변화 추정치와 신뢰도를 기록하고, 테스트 중 출시된 버전의 영향을 확인한다.
- [ ] [PPO 결과 적용](https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/apply-a-test-treatment-to-your-product-page/)은 되돌릴 수 없다. 적용 대상은 스크린샷과 미리보기이며 아이콘은 새 버전에서 기본 아이콘으로 설정한다.
- [ ] [Custom Product Pages (CPP)](https://developer.apple.com/help/app-store-connect/create-custom-product-pages/configure-multiple-product-page-versions/)는 사용자 목적별로 미디어와 홍보 문구를 달리해 고유 URL이나 지정 키워드 검색으로 연결한다. 공개 전 [심사](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-a-custom-product-page)가 필요하다. 승인된 앱은 iOS 버전과 별도로 제출할 수 있다.
- [ ] CPP는 페이지별 최초 다운로드 5건부터 노출, 다운로드, 전환율을 확인한다. 유입 경로가 다른 페이지 간 차이를 PPO의 무작위 실험 결과처럼 해석하지 않는다.

## 제출과 공개 확인

- [ ] [앱 버전 제출](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/) 전 빌드와 필수 정보, 함께 제출될 항목을 대조한다. Add for Review는 제출 준비 단계다. Submit for Review 후 접수와 심사 시작을 구분해 기록한다.
- [ ] [버전별 출시 설정](https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/select-an-app-store-version-release-option/)에서 수동, 승인 후 자동, 지정 일시 이후 자동 중 현재 선택을 확인한다. 수동인 경우 승인 뒤 Pending Developer Release에서 플랫폼별 출시 작업이 남는다.
- [ ] [단계적 출시](https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases/)는 업데이트의 자동 배포에 적용된다. 사용자는 기간 중에도 직접 내려받을 수 있다. 승인 상태와 대상 국가별 실제 스토어 노출, 적용 문구 및 이미지 순서를 별도로 기록한다.
