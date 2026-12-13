# Google Play 등록정보와 출시 준비

각 항목에 확인일과 근거를 남긴다. 콘솔에서 확인하지 못한 항목은 미확인으로, 지원하지 않는 기기 등은 사유와 함께 해당 없음으로 표시한다.

## 대상과 노출

- [ ] 콘솔의 앱 이름과 패키지 ID를 배포 빌드와 공개 링크에 대조한다. 기존 초안, 심사 중인 변경, 실행 중인 실험과 이번 작업의 범위를 구분한다.
- [ ] [배포 국가](https://support.google.com/googleplay/android-developer/answer/7550024?hl=ko), 트랙, [기기 호환성과 제외](https://support.google.com/googleplay/android-developer/answer/7353455?hl=ko)를 먼저 확인한다. 번역을 추가해도 배포 지역은 늘어나지 않는다.
- [ ] [등록정보 실적](https://support.google.com/googleplay/android-developer/answer/9859173?hl=ko)을 국가·언어·검색·탐색·외부 유입별로 나눈다. 노출, 설치 버튼 클릭, 실제 설치 획득을 구별하고 변경 전 기간과 지표 정의를 기록한다.
- [ ] [카테고리와 태그](https://support.google.com/googleplay/android-developer/answer/9859673?hl=ko)가 첫 실행에서 확인할 수 있는 핵심 기능과 일치하는지 본다. 관련성이 높은 태그를 최대 5개 선택한다.

## 문안과 현지화

- [ ] [기본 등록정보](https://support.google.com/googleplay/android-developer/answer/9859152?hl=ko)에서 앱 이름 30자, 간단한 설명 80자, 자세한 설명 4,000자 한도를 언어별로 확인한다. 지원 이메일과 연결된 웹페이지도 점검한다.
- [ ] 검색 목적에 맞는 기능을 첫 문장과 첫 화면에 보여 준다. 유료 기능, 가입·기기 제한을 설명하고 [메타데이터 정책](https://support.google.com/googleplay/android-developer/answer/9898842?hl=ko)에 따라 키워드 반복, 무관한 브랜드, 순위·가격 홍보를 제거한다.
- [ ] 직접 번역이 없는 기본 등록정보는 자동 번역 또는 기본 언어로 표시될 수 있다. [직접 등록한 번역](https://support.google.com/googleplay/android-developer/answer/9844778?hl=ko)은 원문 변경 시 다시 검토한다. 앱 내부 언어, 스크린샷 속 글자와 동영상은 별도로 확인한다.
- [ ] [맞춤 등록정보](https://support.google.com/googleplay/android-developer/answer/9867158?hl=ko)는 국가·전용 URL 등 대상 조건과 유입 경로를 대조한다. 자동 번역이 없으므로 각 등록정보의 기본 언어와 추가 번역을 확인한다.
- [ ] 언어별로 제목·설명·이미지·동영상의 실제 표시본과 기본 언어로 대체된 항목을 기록한다. 긴 문구와 오른쪽에서 왼쪽으로 읽는 언어의 잘림·정렬을 살핀다.

## 그래픽과 기기별 화면

[미리보기 애셋 규격](https://support.google.com/googleplay/android-developer/answer/9866151?hl=ko)과 대상 앱의 기기별 입력란을 함께 확인한다. 아래 크기는 픽셀 기준이다.

- [ ] **게시 필수** 아이콘은 512×512, 알파 포함 32비트 PNG, 최대 1,024KB다. 그래픽 이미지는 1,024×500의 JPEG 또는 알파 없는 24비트 PNG다. 주요 문구가 가장자리나 재생 버튼에 가리지 않는지 본다.
- [ ] **휴대전화** 기본 등록은 스크린샷 2~8장이다. 일반 규격은 JPEG 또는 알파 없는 24비트 PNG, 각 변 320~3,840이며 긴 변은 짧은 변의 2배 이하다.
- [ ] **일부 추천 영역 조건** 앱은 4장 이상, 게임은 같은 방향의 실제 플레이 화면 3장 이상을 준비한다. 가로는 16:9로 최소 1,920×1,080, 세로는 9:16으로 최소 1,080×1,920이다. 조건을 충족해도 노출은 보장되지 않는다.
- [ ] **[폴더블 선택 등록](https://support.google.com/googleplay/android-developer/answer/9859152?hl=ko)** 3~8장 중 펼친 화면은 정사각형(1:1)과 직사각형(4:3 또는 3:4), 접힌 화면은 10:16 또는 16:10으로 준비한다. 각 변 960~3,840, 장당 최대 8MB다.
- [ ] **태블릿·Chromebook 권장** 해당 화면 폭에서 직접 촬영한다. 4장 이상, 가로 16:9 또는 세로 9:16을 권장한다. 휴대전화 이미지를 늘리지 않는다.
- [ ] **해당 기기 배포 시 필수** Wear OS는 현재 UI만 담은 정사각형 화면을 최소 384×384로 1장 이상 제공한다. Android TV는 TV 화면 1장 이상과 TV 배너가 필요하다.
- [ ] **Android Automotive OS** 주차 앱은 선택이고 그 외 카테고리는 필수다. 등록 시 범용 UI로 세로 800×1,280과 가로 1,024×768을 각각 2장 이상 준비한다.
- [ ] **Android XR** 헤드셋에 표시하려면 8:5 화면 4~8장, 최소 1,920×1,200, 장당 최대 8MB가 필요하다.
- [ ] **미리보기 동영상 선택** 일부 게임 추천 영역에는 필요하다. 단일 YouTube 영상의 공개 또는 일부 공개 설정, 광고 해제, 연령 제한 없음과 삽입 가능 여부를 확인한다.
- [ ] 실제 기능을 가상 데이터로 촬영한다. 처음 세 장의 흐름, 언어, 방향, 잘림, 중복과 대체 텍스트를 점검한다. 원본과 순서를 보존하고 저작권과 [AI 사용 신고](https://support.google.com/googleplay/android-developer/answer/17262077?hl=ko)를 각 자료별로 확인한다.

## 실험과 검토 제출

- [ ] [A/B 실험](https://support.google.com/googleplay/android-developer/answer/12053285?hl=ko)은 기본 그래픽과 현지화된 문안·그래픽 중 목적에 맞게 선택한다. 적용 언어와 제외 대상을 확인하고 가설 한 가지, 대조군, 트래픽 비율, 목표 지표와 최소 감지 효과를 정한다.
- [ ] 결과의 신뢰 구간과 표본을 검토한다. 데이터가 부족하면 승자 적용을 보류한다. 같은 시기 출시나 광고 변경을 기록하고 실험 결과 적용은 승인 범위에서 진행한다.
- [ ] [앱 콘텐츠](https://support.google.com/googleplay/android-developer/answer/9859455?hl=ko)에서 개인정보처리방침, 광고, 대상 연령, 콘텐츠 등급, 민감 권한과 카테고리별 신고를 검토한다. [데이터 보안](https://support.google.com/googleplay/android-developer/answer/10787469?hl=ko)은 SDK를 포함한 실제 수집·공유 동작과 대조한다.
- [ ] 로그인 등 제한된 기능이 있으면 심사자가 접근할 수 있는 절차를 검증하고 필요한 정보는 콘솔의 앱 액세스 항목에만 입력한다. 정책 상태와 미해결 오류를 확인한다.
- [ ] [새 버전 출시](https://support.google.com/googleplay/android-developer/answer/9859348?hl=ko)도 범위에 있으면 테스트 요건과 프로덕션 접근 권한, 서명·버전 코드·대상 API, 출시 노트, 국가와 배포 비율을 대조한다. 등록정보만 바꾸는 경우 새 빌드를 올리지 않는다.
- [ ] 초안 저장 후 다시 열어 언어별 문구와 기기별 순서를 대조한다. [게시 개요](https://support.google.com/googleplay/android-developer/answer/9859654?hl=ko)에서 이번 변경만 분리하고 관리형 게시 여부를 확인한다. 승인된 단계까지만 진행한다.
- [ ] 저장, 검토 제출, 심사 결과, 실제 공개, 대상 지역·기기에서의 확인을 각각 기록한다. [결제·정산](billing.md)과 [출시 후 운영 및 성과 확인](operations.md)은 별도 절차를 따른다.
