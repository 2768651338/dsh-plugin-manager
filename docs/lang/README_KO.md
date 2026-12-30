<!-- 한국어 버전. English: README.md -->
<div align="center">

# dsh-plugin-manager

> **모든 플러그인이 드디어 스스로를 말합니다** — 중국어 이름, 쉬운 설명, 원클릭 켜기/끄기, 그리고 UI 안에서 바로 쓰는 메모 편집을 DeepSeek Harness에 제공합니다.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.12.0-success.svg)](https://github.com/2768651338/dsh-plugin-manager/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)

<br>

<img src="../assets/preview.png" alt="플러그인 관리자 탭 — 실제 스크린샷" width="720">

**설정 → 플러그인 → 플러그인 관리자** · 165개 플러그인 카탈로그, 원클릭 전환, 그 자리에서 메모 편집.

<br>

[**English**](../README.md) · [**中文**](README_ZH.md) · [**Español**](README_ES.md) · [**日本語**](README_JA.md) · [**Deutsch**](README_DE.md) · [**Русский**](README_RU.md) · [**Português**](README_PT.md)

</div>

> ⚠️ 이 번역은 영어 버전보다 뒤처질 수 있습니다. 카탈로그 수록 자가 점검용 섹션(호환성 / 빠른 시작 / 설정 / 권한과 데이터 / 문제 해결 / 보안)은 [영어 버전](../README.md)을 기준으로 합니다.

---

> **2026-12-30 · v0.12.0** — **DSH 0.4.0-rc.2** 대응 (`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`; Cordis 4.3.0, `@deepseek-ai/cordis-plugin-loader` / `include` / `group` 1.3.0, React 19). 클라이언트의 Remote 네임스페이스 조회를 Cordis 0.4의 콜론 키 `remote:<namespace>`(`remote:dshPluginManager`)로 옮겼으며 설정 진입점은 `settings.section` 그대로입니다. Windows Edge의 격리된 실제 DSH 0.4.0-rc.2 Web UI에서 검증: 248개 플러그인 / 221개 활성 로드, 활성화·메모 쓰기 반영 및 핫 리로드, 11개 스위트 모두 통과. 패키징된 데스크톱 앱은 이번 버전에서 테스트하지 않았습니다.
>
> **2026-12-14 · v0.11.0** — **DSH 0.3.0-rc.1** 대응 (`engines.dsh` = `>=0.3.0-rc.1 <0.4.0-0`; Cordis 4.2.0, `@deepseek-ai/dsh-loader` / `include` / `group` 1.2.0, React 19). 동작 변경 없음: 듀얼 폼 codec과 `settings.section` 진입점을 그대로 유지하고, 호환성 게이트는 새 범위의 호스트만 허용합니다. v0.10.0은 DSH 0.2.3-alpha.4의 마지막 버전입니다. Windows Edge의 격리된 실제 DSH 0.3.0-rc.1 Web UI에서 검증: 234개 플러그인 / 204개 활성 로드, 활성화 쓰기 반영, api-limit 204→203→204 왕복, 11개 스위트 모두 통과. 패키징된 데스크톱 앱은 이번 버전에서 테스트하지 않았습니다.
>
> **2026-10-20 · v0.9.0** — **DSH 0.2.1-rc.2** 지원. 클라이언트 의존성은 패키지 이름으로 선언합니다. 독립 행 `dsh-plugin-manager`와 Remote 네임스페이스 `dshPluginManager`를 사용해 공식 관리자를 유지합니다. 업데이트 후 DSH를 다시 시작하고 Ctrl+F5를 누르세요.
>
> 🆕 **2026-10-01 · v0.7.0** — **DSH 0.2.0** 대응(`0.2.0-rc.2`로 검증)과 동시에 0.1.x 호스트도 계속 동작: 듀얼 폼 codec 산출물이 0.1.x(zod 인스턴스)와 0.2.0(`create()` 팩토리) 양쪽 typert 체인에 모두 등록되어, 전체 e2e 스위트가 0.2.0-rc.2와 0.1.5-rc.3 양쪽에서 모두 통과합니다. 카탈로그에는 0.2.0 행(`dsh-hmr`, DeepSeek LLM 분할, 공식 플러그인 관리자 행)이 추가되었고 peer 범위는 `0.2.0-rc.0`+로 확대되었습니다. 핫 리로드도 0.2.0에서 계속 동작합니다(`dsh-hmr` 서비스가 전역 패치 파일을 감시).
>
> 🆕 **2026-10-01 · v0.6.0** — **DSH 0.1.5** 대응(`0.1.5-rc.3` 패키지 세트로 검증): 호스트/클라이언트 양쪽 모두 0.1.5-rc.3에서 빌드되고 전체 e2e 스위트를 통과했으며, 테스트 스위트가 자기완결형이 되어 로컬 DSH 설치가 필요 없습니다. `@linxin666/dsh-web-ui-all`과의 로캘 네임스페이스 충돌도 수정했습니다.
>
> 🆕 **2026-08-14 · v0.3.0** — UI 안에서 메모 편집이 추가되었습니다. 카드의 **메모 편집**을 클릭하면 `catalog.json`을 건드리지 않고 플러그인 이름을 바꾸거나 설명을 다시 쓸 수 있습니다.
>
> 🔧 **v0.2.x** — tsx 소스 실행 시 엔드포인트 404(`./typert` 엄격 등록)와 cordis 주입 접근(`ctx.get` 채널) 문제를 수정했습니다.

---

## 호환성

| 항목 | 값 |
|------|-----|
| DSH 버전 | **0.4.0-rc.2** (`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`); 0.3.x는 지원하지 않음 — DSH 0.3.0-rc.1은 v0.11.0에 머무르세요 |
| 검증 | **2026-12-30**, Windows / Node 24: 0.4.0-rc.2 SDK로 typecheck + 빌드; 11개 스위트 독립 통과(Host RPC, 라이프사이클, 게이트웨이, 뷰, 편집, 브라우저, 통합, 패치 행, claims e2e, 카탈로그). 격리된 실제 Web UI(0.4.0-rc.2): 248개 플러그인(221개 활성) 로드, `/api/dshPluginManager/list` 200 응답, api-limit 비활성→220→활성→221 핫 리로드, 메모 편집/복원이 catalog.json에 반영, 콘솔 깨끗함. 패키징된 데스크톱 앱은 테스트하지 않았습니다. |
| 설치 방식 | `dsh plugin --profile web add` (번들 패치 + 이중 행) |

## 왜 필요한가

| 고통 | 이전에는 | 이 플러그인으로 |
|------|----------|-----------------|
| 플러그인 목록이 무의미 | 영어 모듈 이름뿐이라 각 행이 뭘 하는지 모름 | 모든 플러그인에 중국어 이름 + 한 줄 설명 + 카테고리 |
| 전환이 수작업 | `cordis.patch.yml`을 손으로 편집(망가지기 쉬움) | 원클릭 스위치, 줄 단위 수술 편집, 약 1초 내 핫 리로드 |
| 미등록 플러그인은 여전히 미스터리 | 폴백 문구뿐 | UI 안에서 직접 메모 추가 |
| 실수 클릭에서 안전하지 않음 | 어떤 행이든 비활성화 가능 | 시스템 행 잠금, `!!js` 제어 행 라벨 표시 |

## 설치

```bash
# 방법 1: npm에서 설치(현재 버전)
dsh plugin --profile web add @txc2768651338/dsh-plugin-manager@0.12.0

# 방법 2: GitHub에서 설치(dsh-navbar와 동일한 번들 메커니즘)
dsh plugin --profile web add github:2768651338/dsh-plugin-manager#main

# 방법 3: zip으로 설치(Release 페이지에서 다운로드)
# 공백 없는 경로에 압축을 푼 뒤:
dsh plugin --profile web add file:/<압축해제-경로>/dsh-plugin-manager

# 방법 4: 로컬 빌드(이 저장소를 클론)
pnpm build   # tsc + tsdown → lib/index.js(호스트 절반)와 lib/client.js(브라우저 절반)
dsh plugin --profile web add file:./dsh-plugin-manager
```

> 그런 다음 **DeepSeek Harness를 재시작**하고 **Ctrl+F5**를 한 번 누르세요. 설정 → 플러그인 → 플러그인 관리자를 엽니다.
> `lib/` 산출물이 커밋되어 있어 GitHub 설치는 로컬 빌드가 필요 없습니다.

## 기능

| 기능 | 설명 |
|------|------|
| 📚 이중 언어 카탈로그 | 195개 이상의 내장 항목(이름 / 설명 / 카테고리)을 중국어·영어로 수록 — 영어 UI에서는 영어를 우선하며, 없으면 중국어 대신 짧은 모듈명 + 영어 설명으로 대체. 플러그인별 커스터마이징 지원 |
| 🔘 원클릭 전환 | `~/.dsh/cordis.patch.yml`(전역 레이어)에 기록하면 DSH의 HMR 감시자가 약 1초 내 재적용; 활성화 시 하위 레이어를 덮는 명시적 `disabled: false` 기록 |
| ✏️ UI 메모 편집 | 각 카드의 “메모 편집”으로 중국어 이름/설명 수정(`~/.dsh/plugin-manager/catalog.json`에 저장), 원클릭 기본값 복원 |
| 🛡️ 안전장치 | 부트스트랩/전송/설정 셸 행은 “시스템”으로 잠금; `!!js` 표현식 행은 “표현식 제어”로 표시 |
| 🔍 검색과 필터 | 이름/설명/모듈로 검색, 카테고리 필터, 활성 개수 요약 |
| 💾 백업과 복원 | 메모 + 플러그인 목록(프로필 의존성/번들) + 활성화/비활성화 패치를 JSON 하나로 내보내기; 가져오기는 병합(기존 항목을 삭제하지 않음)하고 정확한 재설치 명령을 표시 |

## 동작 원리

| 절반 | 파일 | 역할 |
|------|------|------|
| 호스트 | `lib/index.js` | `dshPluginManager` cordis 서비스(Typert 원격) 등록: `list` / `setEnabled` / `setOverride` / `removeOverride` / `exportBackup` / `importBackup`. 전환은 패치 파일 수술 편집 — 주석과 `!!js` 표현식 보존, 쓰기 전 재읽기로 동시 편집 병합 |
| 호스트 | `lib/typert.host.js` | `./typert`를 내보내고 typert-loader가 **엄격한 호출 정의**로 등록. 핵심 수정: tsx 소스 실행 시 게이트웨이와 외부 플러그인이 typert-protocol 사본을 각각 가질 수 있고, 데코레이터 마커가 사본 간에 보이지 않음(증상: 모든 호출이 404). 엄격 등록은 공유 레지스트리를 거쳐 모듈 인스턴스 정체성 문제를 우회 |
| 브라우저 | `lib/client.js` | 주입 없는 `ctx.get()` 채널로 `dshPluginManager` 원격 네임스페이스를 마운트(자체 마운트 교착 방지)하고 `settings.section` 슬롯에 진입점 등록 |

> 런타임 의존성: `@deepseek-ai/cordis`와 `@deepseek-ai/dsh-typert-protocol`은 DSH의 `profiles/node_modules` 폴백 링크로 해결되며 pnpm 추가 다운로드가 필요 없습니다.

## 커스텀 메모

아무 카드에서 **메모 편집**을 클릭하세요. 두 필드를 모두 비우고 저장하면 해당 플러그인의 커스터마이징이 제거됩니다. 고급 사용자는 `~/.dsh/plugin-manager/catalog.json`을 직접 편집해도 됩니다:

```json
{
  "@dsh-external/dsh-navbar": { "name": "对话导航条", "desc": "对话区右缘的消息节点导航" }
}
```

우선순위: 오버라이드 파일 > 내장 카탈로그 > 영어 짧은 이름.

## 보안

이 플러그인은 DSH 호스트의 접근 제어를 사용합니다. DSH 0.2.1부터 소유자 Peer만 Remote 인터페이스를 호출할 수 있으며, 다른 Peer와 연결이 종료된 Peer는 거부됩니다. 이전 호스트에서는 해당 버전의 신뢰 경계가 적용됩니다. 화면에는 로컬 설정 경로가 표시됩니다.

## 프로젝트 구조

```text
src/
  index.ts              호스트 절반: PluginManagerGateway(list / setEnabled / setOverride / removeOverride)
  patch-file.ts         패치 파일 수술 편집기(순수 함수)
  catalog.ts            내장 카탈로그 + 시스템 보호 집합
  types.ts              공유 데이터 타입
  typert-host.ts        엄격 엔드포인트 등록 산출물(./typert)
  client/
    index.ts            브라우저 절반: 원격 네임스페이스 마운트 + 탭 등록
    remote.ts           클라이언트 원격 산출물(엄격 zod codec)
    PluginManagerTab.tsx 탭 UI(목록 / 전환 / 메모 편집)
    locales.ts          zh/en 사전
cordis.patch.yml        번들 패치(plugin-manager 행 삽입)
lib/                    빌드 산출물(커밋됨; GitHub 설치는 빌드 생략)
tests/                  스모크 / 엔드투엔드 테스트
```

## 테스트

```bash
node tests/patch-file.smoke.mjs   # 패치 편집기 스모크 테스트 9개
node tests/host-gateway.e2e.mjs   # 호스트 게이트웨이 엔드투엔드(오버라이드 파일 내용 포함)
node tests/claims.e2e.mjs         # 일반 node 및 tsx 소스 실행에서의 엔드포인트 등록
```

> 테스트 스크립트 안의 절대 경로는 로컬 DSH 설치를 가리키는 개발 전용이며 런타임 동작에 영향을 주지 않습니다.

## 참고 사항

- 브라우저 측 플러그인(ui-* / client-*) 비활성화는 페이지를 새로고침해야 완전히 반영됩니다;
- 패치 파일을 손으로 편집할 때는 행 블록 구조(열 0의 `- ` 대시)를 유지하세요;
- 제거: `dsh plugin --profile web remove @txc2768651338/dsh-plugin-manager`.

---

## 스타 히스토리

<a href="https://www.star-history.com/?repos=2768651338%2Fdsh-plugin-manager&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&theme=dark&legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&legend=top-left" />
    <img alt="Star History Chart" src="https://api.star-history.com/image?repos=2768651338/dsh-plugin-manager&type=date&legend=top-left" />
  </picture>
</a>

---

<div align="center">

MIT License © [2768651338](https://github.com/2768651338)

DeepSeek Harness의 공개 플러그인 메커니즘 기반 — DeepSeek와 무관합니다.

</div>
