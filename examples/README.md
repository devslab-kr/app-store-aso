# Offline audit example · 오프라인 점검 예시

Run both commands from the repository root with Node.js 20 or later. [sample.json](sample.json) uses fictional data and requires no store account.

저장소 루트에서 Node.js 20 이상으로 아래 명령을 실행하세요. [예시 파일](sample.json)은 가상 데이터만 사용하며 스토어 계정이 필요 없습니다.

```sh
node bin/app-store-aso.mjs audit examples/sample.json --json
node bin/app-store-aso.mjs audit examples/sample.json --strict
```

![Text output from the sample audit, showing an empty description on Google Play and an unverified description on the App Store](01-two-stores.png)

## Two fields to compare · 두 항목 비교

| Field · 항목 | Google Play | Apple App Store |
| --- | --- | --- |
| `en-US.description` | `""` → `gap` | `null` → `unknown` |
| `billing.restore` | `pass` + `evidence: ""` → `unknown` | `pass` + sandbox note · 샌드박스 기록 → `pass` |

![An empty string produces a gap while null stays unknown](02-missing-data.png)

![A purchase restoration marked pass without evidence remains unknown](03-billing.png)

An empty required description is a confirmed gap. A null value means the description was never checked. Both stores claim a successful restore, but only Apple includes supporting evidence. Use `--json` to see passing rows.

필수 설명이 빈 문자열이면 미비, 확인하지 않아 `null`이면 미확인입니다. 양쪽 모두 복원을 `pass`로 입력했지만 근거를 적은 Apple만 확인으로 집계됩니다. 확인된 행은 `--json`에서 볼 수 있습니다.

## Expected totals · 예상 집계

| Store · 스토어 | gap · 미비 | unknown · 미확인 | pass · 확인 | na · 해당 없음 | Total · 합계 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Google Play | 2 | 69 | 5 | 0 | 76 |
| Apple App Store | 0 | 68 | 7 | 1 | 76 |

Totals include app ID, observation date and localized metadata. Omitted checks count as `unknown`. Google’s second gap is the separate `listing.metadata` check. The JSON command exits **0**. The final `--strict` command exits **2** whenever gaps or unknowns remain.

집계에는 앱 ID, 확인 날짜, 언어별 등록정보가 포함됩니다. 생략한 점검 항목은 미확인입니다. Google의 두 번째 미비는 별도로 입력한 `listing.metadata`입니다. JSON 명령의 종료 코드는 **0**입니다. 마지막 `--strict` 명령은 미비 또는 미확인이 남아 **2**로 종료합니다.
