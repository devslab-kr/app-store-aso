# App Store ASO for Google Play and Apple App Store Connect

[View on skills.sh](https://www.skills.sh/devslab-kr/app-store-aso/app-store-aso) · [npm package](https://www.npmjs.com/package/@devslab/app-store-aso) · [Skill instructions](https://github.com/devslab-kr/app-store-aso/blob/main/skills/app-store-aso/SKILL.md) · [77 checks](skills/app-store-aso/references/checklist.json) · [한국어 사용법](#설치)

Review a release, investigate a drop in installs, or check a subscription issue on Google Play and Apple App Store Connect. **App Store ASO** is one [Agent Skill](https://agentskills.io/specification) for Claude Code, Codex, Gemini CLI and compatible clients. It separates confirmed problems from missing evidence. An optional Node.js CLI checks local data offline.

## Quick start

Choose one way to use the same 77 checks.

| Environment | How to start |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | Install with `--agent claude-code`. Type `/app-store-aso` followed by the request. |
| [Codex](https://developers.openai.com/codex/skills/) | Install with `--agent codex`. Type `$app-store-aso` followed by the request. |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | Install with `--agent gemini-cli`. Check `gemini skills list` in a version with skill support and ask for App Store ASO. |
| Other clients that read `.agents/skills` | Install with `--agent universal` or copy the [skill folder](https://github.com/devslab-kr/app-store-aso/tree/main/skills/app-store-aso) into the client's skills directory. |
| [Claude web](https://support.claude.com/en/articles/12512180-use-skills-in-claude) with custom skills enabled | Upload [app-store-aso.zip](https://github.com/devslab-kr/app-store-aso/releases/latest/download/app-store-aso.zip) in Customize → Skills. |
| Chat with file attachments | Attach [app-store-aso.md](https://github.com/devslab-kr/app-store-aso/releases/latest/download/app-store-aso.md) with redacted evidence. Ask the assistant to follow the attached guide. This works for a single conversation. |

From the project root, run this with Node.js 20+ and substitute your agent from the table. Omit `--project` for a user install. The default remains Codex.

```sh
npx --yes @devslab/app-store-aso@latest install --agent claude-code --project
```

You can also install with the [Vercel Skills CLI](https://skills.sh/docs/cli). Choose the clients in the installer.

```sh
npx skills add devslab-kr/app-store-aso --skill app-store-aso --copy
```

Start a new session and try this request in your preferred language.

```text
Use App Store ASO to audit both stores in read-only mode. Prioritize release blockers and missing localized screenshots. Flag any evidence you could not access.
```

| Goal | What the skill checks |
| --- | --- |
| Get discovered | Search intent, localized metadata, screenshots by device, custom pages and experiments |
| Prepare a release | Review requirements, policy notices, rollout settings and live availability |
| Investigate regressions | Crashes, Android ANRs, ratings, support themes, acquisition and retention |
| Check payments | Purchase and restore flows, subscription changes, refunds and payout discrepancies |

The checklist has 61 shared checks, 9 specific to Google and 7 specific to Apple. [Run the offline example](examples/README.md) to see why a blank description is flagged as a gap while one you haven't checked stays unknown. No store account is needed.

The guides and CLI reports are in Korean. The CLI checks a local JSON file and never connects to your store accounts. For live checks, the agent needs authorized access or redacted reports. Do not include customer records or credentials.

앱의 등록정보를 개선하고 출시와 운영에서 놓친 일을 찾습니다. **확인된 문제와 확인할 수 없는 항목을 구분**합니다. Google Play 70개, Apple 68개 항목을 다루며 공통 61개를 포함해 총 77개 기준이 있습니다.

## 설치

한 가지 방법을 선택하세요. 같은 점검표를 사용하므로 여러 도구에 맞춰 가이드를 따로 관리할 필요가 없습니다.

- **Claude 웹**에서 사용자 지정 스킬을 지원하면 [스킬 ZIP](https://github.com/devslab-kr/app-store-aso/releases/latest/download/app-store-aso.zip)을 내려받아 압축된 상태로 Customize → Skills에서 업로드하고 활성화합니다.
- **파일을 읽을 수 있는 일반 AI 채팅**에는 [통합 Markdown](https://github.com/devslab-kr/app-store-aso/releases/latest/download/app-store-aso.md)을 첨부하고 “첨부한 App Store ASO 기준으로 제공한 자료를 점검해 줘”라고 요청하세요. 지침과 점검표가 모두 들어 있습니다. 대화에 파일을 첨부해도 자동으로 설치되거나 콘솔에 연결되지는 않습니다.
- **개발 도구**에서는 Node.js 20 이상으로 대상 프로젝트 루트에서 아래 명령 중 하나를 실행하세요. 사용자 전체에 설치하려면 `--project`를 빼고, 경로만 확인하려면 `--dry-run`을 추가합니다.

```sh
# Claude Code
npx --yes @devslab/app-store-aso@latest install --agent claude-code --project

# Codex
npx --yes @devslab/app-store-aso@latest install --agent codex --project

# Gemini CLI
npx --yes @devslab/app-store-aso@latest install --agent gemini-cli --project

# .agents/skills를 읽는 도구
npx --yes @devslab/app-store-aso@latest install --agent universal --project
```

| 설치 대상 | 프로젝트 위치 | 사용자 기본 위치 |
| --- | --- | --- |
| `claude-code` | `.claude/skills` | `~/.claude/skills` |
| `codex` (기본값) | `.agents/skills` | `~/.codex/skills` |
| `gemini-cli` | `.gemini/skills` | `~/.gemini/skills` |
| `universal` | `.agents/skills` | `~/.agents/skills` |

각 경로 아래에 `app-store-aso`가 생성됩니다. 사용자 설치는 설정된 `CLAUDE_CONFIG_DIR` 또는 `CODEX_HOME`을 해당 도구에서 우선합니다. 설치 내용이 같으면 유지하고 다르면 덮어쓰지 않습니다. 같은 경로를 읽는 도구에는 한 번만 설치하세요. 예를 들어 Codex와 Gemini CLI를 함께 쓰는 프로젝트는 `--agent universal --project` 한 번으로 충분합니다. Gemini CLI가 프로젝트 폴더를 신뢰하지 않으면 스킬을 불러오지 않을 수 있습니다. v0.1.1을 사용 중이라면 기존 Codex 스킬을 다시 설치할 필요가 없습니다.

[GitHub 릴리스](https://github.com/devslab-kr/app-store-aso/releases/latest)에서도 패키지를 받을 수 있습니다. 버전을 고정하려면 `@latest`를 `@0.2.0`으로 바꿉니다. 저장소를 복제한 경우에는 `npx --yes @devslab/app-store-aso@latest` 대신 `node bin/app-store-aso.mjs`를 실행하세요.

## 사용 예시

새 세션을 열고 아래 문장 중 하나를 입력하세요. Claude Code에서는 앞에 `/app-store-aso`, Codex에서는 `$app-store-aso`를 붙일 수 있습니다. Gemini CLI 등에서는 “App Store ASO 스킬로”라고 요청하세요. 여러 앱을 함께 개발한다면 앱 이름, 패키지 또는 번들 ID와 대상 국가를 지정하세요.

```text
두 스토어의 전체 운영 상태를 읽기 전용으로 점검해줘. 출시 차단, 결제 문제, 품질 저하부터 정리하고 미확인 항목과 확인 방법을 알려줘.
```

```text
한국어·영어·일본어 문안과 화면을 비교해줘. 휴대폰·폴더블·iPad 누락을 확인하고 개선안과 첫 세 장의 순서를 제안해줘. 콘솔에 저장하지 마.
```

```text
최신 버전과 직전 안정 버전의 충돌, ANR, 사용자 리뷰, 유입과 전환을 비교해줘. 배포 중단을 검토할 근거와 데이터 한계를 알려줘.
```

```text
유료 상품과 구독, 무료 체험, 구매 복원, 해지·환불, 알림, 지급 보류와 정산 차이를 비식별 자료로 점검해줘. 필요한 내부 결재도 정리해줘.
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

릴리스 파일은 Python 3으로 저장소 루트에서 `python scripts/export_skill.py .`를 실행해 만듭니다. ZIP과 Markdown은 같은 스킬 원본에서 생성됩니다. 스킬과 npm CLI 실행에는 Python이 필요하지 않습니다.

`npm test`로 테스트하고 `npm pack --dry-run`으로 배포 파일을 확인합니다. [MIT](LICENSE) 라이선스를 따릅니다. Google이나 Apple의 공식 제품이 아닙니다.
