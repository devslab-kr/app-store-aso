# App Store ASO for Google Play and Apple App Store Connect

[View on skills.sh](https://www.skills.sh/devslab-kr/app-store-aso/app-store-aso) · [npm package](https://www.npmjs.com/package/@devslab/app-store-aso) · [Skill instructions](skills/app-store-aso/SKILL.md) · [77 checks](skills/app-store-aso/references/checklist.json) · [한국어 사용법](#설치)

Review your store listing, investigate a drop in installs, or check a release before expanding its rollout. **App Store ASO** combines a Codex skill with an offline Node.js CLI. It separates confirmed problems from missing evidence across Google Play and Apple App Store Connect.

## Quick start

Choose one installation method. For a single Codex project, run the [Vercel Skills CLI](https://skills.sh/docs/cli) from its root.

```sh
npx skills add devslab-kr/app-store-aso --skill app-store-aso --agent codex --copy
```

To install for all your Codex projects with Node.js 20 or later, use npm.

```sh
npx --yes @devslab/app-store-aso@latest install
```

Open a new Codex session in your app repository. Try one of these prompts.

```text
$app-store-aso Audit both stores in read-only mode. Prioritize release blockers and missing localized screenshots. Flag any evidence you could not access.
```

```text
$app-store-aso Compare conversion, crash trends and subscription issues before and after our latest release. Show the sample size and the next check for each finding.
```

| Goal | What the skill checks |
| --- | --- |
| Get discovered | Search intent, localized metadata, screenshots by device, custom pages and experiments |
| Prepare a release | Review requirements, policy notices, rollout settings and live availability |
| Investigate regressions | Crashes, Android ANRs, ratings, support themes, acquisition and retention |
| Check payments | Purchase and restore flows, subscription changes, refunds and payout discrepancies |

The checklist has 61 shared checks, 9 specific to Google and 7 specific to Apple. [Run the offline example](examples/README.md) to see why a blank description is flagged as a gap while one you haven't checked stays unknown. No store account is needed.

The guides and CLI reports are in Korean. Ask Codex in your preferred language. The CLI checks a local JSON file and never connects to your store accounts. For live checks, the agent needs authorized access or redacted reports. Do not include customer records or credentials.

앱의 등록정보를 개선하고 출시와 운영에서 놓친 일을 찾습니다. **확인된 문제와 확인할 수 없는 항목을 구분**합니다. Google Play 70개, Apple 68개 항목을 다루며 공통 61개를 포함해 총 77개 기준이 있습니다.

## 설치

한 프로젝트에서만 사용할 때는 [skills.sh의 App Store ASO](https://www.skills.sh/devslab-kr/app-store-aso/app-store-aso)를 해당 프로젝트 루트에서 Vercel Skills CLI로 설치합니다. 아래 방법 중 하나를 선택하세요.

```sh
npx skills add devslab-kr/app-store-aso --skill app-store-aso --agent codex --copy
```

모든 Codex 프로젝트에서 사용할 때는 Node.js 20 이상과 npm을 사용합니다. [npm 패키지](https://www.npmjs.com/package/@devslab/app-store-aso)에서 설치하려면 아래 명령을 실행하세요.

```sh
npx --yes @devslab/app-store-aso@latest install
```

GitHub에 보관된 v0.1.1 설치 파일로 버전을 고정할 수도 있습니다.

```sh
npx --yes https://github.com/devslab-kr/app-store-aso/releases/download/v0.1.1/devslab-app-store-aso-0.1.1.tgz install
```

저장소에서 실행할 때는 다음 명령을 사용합니다. 외부 런타임 의존성이 없습니다.

```sh
git clone https://github.com/devslab-kr/app-store-aso.git
cd app-store-aso
node bin/app-store-aso.mjs install --dry-run
node bin/app-store-aso.mjs install
```

기본 경로는 `$CODEX_HOME/skills/app-store-aso`이며 환경 변수가 없으면 `~/.codex/skills/app-store-aso`를 사용합니다. 현재 프로젝트에서만 쓰려면 대상 프로젝트 루트에서 설치 명령 끝에 `--project`를 붙이세요. 설치 위치는 `.agents/skills/app-store-aso`입니다. 기존 파일이 다르면 덮어쓰지 않습니다. 변경 내용을 백업하고 기존 폴더를 옮긴 뒤 다시 설치하세요.

## Codex에서 사용

대상 앱 저장소에서 새 세션을 열고 아래 문장 중 하나를 입력합니다. 여러 앱을 함께 개발한다면 앱 이름, 패키지 또는 번들 ID와 대상 국가를 지정하세요.

```text
$app-store-aso 두 스토어의 전체 운영 상태를 읽기 전용으로 점검해줘. 출시 차단, 결제 문제, 품질 저하부터 정리하고 미확인 항목과 확인 방법을 알려줘.
```

```text
$app-store-aso 한국어·영어·일본어 문안과 화면을 비교해줘. 휴대폰·폴더블·iPad 누락을 확인하고 개선안과 첫 세 장의 순서를 제안해줘. 콘솔에 저장하지 마.
```

```text
$app-store-aso 최신 버전과 직전 안정 버전의 충돌, ANR, 사용자 리뷰, 유입과 전환을 비교해줘. 배포 중단을 검토할 근거와 데이터 한계를 알려줘.
```

```text
$app-store-aso 유료 상품과 구독, 무료 체험, 구매 복원, 해지·환불, 알림, 지급 보류와 정산 차이를 비식별 자료로 점검해줘. 필요한 내부 결재도 정리해줘.
```

## 점검 범위

| 영역 | 세부 항목 |
| --- | --- |
| [Google Play](skills/app-store-aso/references/google-play.md) | 기본·맞춤 등록정보, 현지화, 태그, 지원 기기별 이미지, 정책, 트랙과 사전 출시 |
| [Apple](skills/app-store-aso/references/apple.md) | 제품 페이지, 검색어, 버전별 편집 조건, PPO 실험, 맞춤형 페이지, 심사와 출시 |
| [모니터링과 성과](skills/app-store-aso/references/operations.md) | 품질, 장애, 배포 단계, 경고, 유입, 획득, 전환, 유지, 실험 |
| [리뷰와 지원](skills/app-store-aso/references/reviews.md) | 평점과 문의 추세, 답변 초안, 지원 경로, 신고와 후속 확인 |
| [결제·결재·정산](skills/app-store-aso/references/billing.md) | 가격, 계약 상태, 상품, 구독, 복원, 환불, 수익과 지급 대사, 승인 범위 |

스킬은 세션에서 허용된 콘솔과 제공된 자료를 활용합니다. 설치만으로 계정에 연결하거나 지속 감시를 시작하지 않습니다. 공개 답변, 심사 제출, 배포 등은 요청 범위를 확인합니다. 금융 점검은 읽기 전용입니다. 실제 주문 원문, 로그인 정보, 고객 정보, 계좌와 세금 서류를 입력하지 마세요.

## 오프라인 점검

CLI는 콘솔에 접속하지 않고 파일의 누락, 문구 길이, 체크리스트 판정과 근거 유무를 검사합니다. 자산 품질, 제출 가능 여부, 증빙의 진위는 해당 콘솔과 실제 화면에서 확인하세요.

먼저 [예시 파일과 결과](examples/README.md)로 필수 설명이 비어 있을 때와 아직 확인하지 못했을 때의 차이를 살펴볼 수 있습니다. 저장소 루트에서 다음 명령을 실행하세요.

```sh
node bin/app-store-aso.mjs audit examples/sample.json --json
```

직접 점검할 앱의 자료를 입력하려면 아래 명령으로 빈 양식을 만드세요.

```sh
npx --yes @devslab/app-store-aso@latest template both > audit.local.json
# 위 파일을 UTF-8로 편집한 뒤 실행
npx --yes @devslab/app-store-aso@latest audit audit.local.json
npx --yes @devslab/app-store-aso@latest audit audit.local.json --json --strict
```

PowerShell 5.1에서는 첫 줄의 리디렉션 대신 `npx --yes @devslab/app-store-aso@latest template both | Set-Content -Encoding UTF8 audit.local.json`을 사용합니다. 한 플랫폼만 점검하면 `both`를 `google` 또는 `apple`로 바꿉니다. 이미 복제한 저장소에서 오프라인으로 실행하려면 `npx --yes @devslab/app-store-aso@latest` 대신 `node bin/app-store-aso.mjs`를 사용하세요.

- `appId`에 대상 식별자, `observedOn`에 확인일을 `YYYY-MM-DD`로 기록합니다. `locales`의 예시 객체를 언어별로 복사하고 `locale`에 `ko-KR` 같은 언어 코드를 넣습니다. `null`은 미확인, 빈 문자열은 직접 확인한 빈 필드입니다.
- Google 이름·짧은 설명·자세한 설명은 30·80·4,000자, Apple 이름·부제·설명·프로모션 문구는 최대 30·30·4,000·170자로 사전 점검합니다. Apple 검색어는 쉼표를 포함해 UTF-8 100바이트를 사용합니다. 콘솔이 표시하는 최종 길이와 언어별 요건도 확인하세요.
- [점검표](skills/app-store-aso/references/checklist.json)의 `status`는 `pass` 확인, `gap` 누락·문제, `unknown` 미확인, `na` 해당 없음입니다. 미확인 외에는 `evidence`에 비식별 근거나 제외 사유를 적습니다. 근거가 없으면 미확인으로 집계합니다. 예를 들어 무료 앱에서 상품이 없다면 해당 상품 항목에 `na`와 확인 근거를 기록합니다.
- 결과 집계에는 점검 항목 외에 앱 식별자·확인일·언어와 문구 검사도 들어갑니다. 출력에서 원문과 증빙 메모를 제외합니다. 입력 파일과 비공개 보고서를 Git에 커밋하지 마세요.
- 정상 종료 코드는 0입니다. 입력·명령 오류는 1이고 `--strict`에서는 미비 또는 미확인 항목이 있으면 2입니다.

## 개발과 라이선스

`npm test`로 테스트하고 `npm pack --dry-run`으로 배포 파일을 확인합니다. [MIT](LICENSE) 라이선스를 따릅니다. Google이나 Apple의 공식 제품이 아닙니다.
