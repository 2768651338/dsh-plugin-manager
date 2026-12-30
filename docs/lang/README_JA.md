<!-- 日本語版。English: README.md -->
<div align="center">

# dsh-plugin-manager

> **すべてのプラグインが、ようやく自分の言葉で語る** — 中国語名、平易な説明、ワンクリックの有効/無効切り替え、そして UI 内でのメモ編集を DeepSeek Harness に提供します。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.12.0-success.svg)](https://github.com/2768651338/dsh-plugin-manager/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)

<br>

<img src="../assets/preview.png" alt="プラグインマネージャータブ — 実際のスクリーンショット" width="720">

**設定 → プラグイン → プラグインマネージャー** · 165 個のプラグインをカタログ化、ワンクリックで切り替え、メモはその場で編集。

<br>

[**English**](../README.md) · [**中文**](README_ZH.md) · [**Español**](README_ES.md) · [**Deutsch**](README_DE.md) · [**Русский**](README_RU.md) · [**Português**](README_PT.md) · [**한국어**](README_KO.md)

</div>

> ⚠️ 本翻訳は英語版より遅れている場合があります。カタログ収録の自己チェック用セクション（互換性 / クイックスタート / 設定 / 権限とデータ / トラブルシューティング / セキュリティ）は[英語版](../README.md)を正とします。

---

> **2026-12-30 · v0.12.0** — **DSH 0.4.0-rc.2** に対応（`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`。Cordis 4.3.0、`@deepseek-ai/cordis-plugin-loader` / `include` / `group` 1.3.0、React 19）。クライアントの Remote 名前空間解決を Cordis 0.4 のコロン区切りキー `remote:<namespace>`（`remote:dshPluginManager`）に移行し、設定入口は `settings.section` のままです。Windows Edge の隔離した実 DSH 0.4.0-rc.2 Web UI で検証：248 プラグイン / 221 有効が読み込まれ、有効化とメモの書き込みが反映・ホットリロードされ、11 スイートすべて通過。パッケージ版デスクトップアプリは本リリースでは未検証です。
>
> **2026-12-14 · v0.11.0** — **DSH 0.3.0-rc.1** に対応（`engines.dsh` = `>=0.3.0-rc.1 <0.4.0-0`。Cordis 4.2.0、`@deepseek-ai/dsh-loader` / `include` / `group` 1.2.0、React 19）。動作変更なし：デュアルフォーム codec と `settings.section` の入口をそのまま維持し、互換ゲートは新しい範囲のホストだけを受け入れます。v0.10.0 は DSH 0.2.3-alpha.4 の最後のリリースです。Windows Edge の隔離した実 DSH 0.3.0-rc.1 Web UI で検証：234 プラグイン / 204 有効が読み込まれ、有効化の書き込みが反映、api-limit が 204→203→204 を往復、11 スイートすべて通過。パッケージ版デスクトップアプリは本リリースでは未検証です。
>
> **2026-10-20 · v0.9.0** — **DSH 0.2.1-rc.2** に対応。クライアント依存をパッケージ名で宣言し、独立した行 `dsh-plugin-manager` と Remote 名前空間 `dshPluginManager` で公式マネージャーを維持します。更新後は DSH を再起動して Ctrl+F5 を押してください。
>
> 🆕 **2026-10-01 · v0.7.0** — **DSH 0.2.0** に対応（`0.2.0-rc.2` で検証）しつつ 0.1.x ホストも引き続き動作：デュアルフォームの codec アーティファクトが 0.1.x（zod インスタンス）と 0.2.0（`create()` ファクトリ）の両 typert チェーンに登録され、e2e スイート全件が 0.2.0-rc.2 と 0.1.5-rc.3 の両方で通過。カタログには 0.2.0 の行（`dsh-hmr`、DeepSeek LLM の分割、公式プラグインマネージャーの行）を追加し、peer 範囲を `0.2.0-rc.0`+ に拡大。ホットリロードも 0.2.0 で引き続き機能します（`dsh-hmr` サービスがグローバルパッチファイルを監視）。
>
> 🆕 **2026-10-01 · v0.6.0** — **DSH 0.1.5** に対応（`0.1.5-rc.3` パッケージセットで検証）：ホスト/クライアント両面が 0.1.5-rc.3 でビルドされ、e2e スイート全件が通過。テストスイートは自己完結型になり、ローカルの DSH インストールは不要です。`@linxin666/dsh-web-ui-all` とのロケール名前空間の衝突も修正。
>
> 🆕 **2026-08-14 · v0.3.0** — UI 内でのメモ編集が登場。カードの **メモを編集** をクリックすれば、プラグインの名前変更や説明の書き換えを `catalog.json` を触らずに行えます。
>
> 🔧 **v0.2.x** — tsx ソース起動時のエンドポイント 404（`./typert` による厳密登録）と cordis のインジェクションアクセス（`ctx.get` チャネル）を修正。

---

## 互換性

| 項目 | 値 |
|------|-----|
| DSH バージョン | **0.4.0-rc.2**（`engines.dsh` = `>=0.4.0-rc.2 <0.5.0-0`）。0.3.x は非対応 — DSH 0.3.0-rc.1 は v0.11.0 のままにしてください |
| 検証 | **2026-12-30**、Windows / Node 24：0.4.0-rc.2 SDK で typecheck + ビルド。11 スイートが独立して通過（Host RPC、ライフサイクル、ゲートウェイ、ビュー、編集、ブラウザ、統合、パッチ行、claims e2e、カタログ）。隔離した実 Web UI（0.4.0-rc.2）：248 プラグイン（221 有効）が読み込まれ、`/api/dshPluginManager/list` が 200、api-limit 無効→220→有効→221 とホットリロード、メモの編集・復元が catalog.json に反映、コンソールはクリーン。パッケージ版デスクトップアプリは未検証。 |
| インストール機構 | `dsh plugin --profile web add`（bundle パッチ + 二重行） |

## なぜ存在するのか

| 悩み | これまで | このプラグインで |
|------|----------|------------------|
| プラグイン一覧が読めない | 英語のモジュール名だけで、各行が何をするのか分からない | 各プラグインに中国語名 + 一文説明 + カテゴリ |
| 切り替えが手作業 | `cordis.patch.yml` を手で編集（壊しやすい） | ワンクリックのスイッチ、行単位の外科的編集、約 1 秒でホットリロード |
| 未収録プラグインは謎のまま | フォールバック文言のみ | UI の中で直接メモを追記できる |
| 誤操作から何も守られない | どの行でも無効化できてしまう | システム行はロック、`!!js` 制御の行にはラベル表示 |

## インストール

```bash
# 方法 1: npm からインストール（現行バージョン）
dsh plugin --profile web add @txc2768651338/dsh-plugin-manager@0.12.0

# 方法 2: GitHub からインストール（dsh-navbar と同じ bundle 機構）
dsh plugin --profile web add github:2768651338/dsh-plugin-manager#main

# 方法 3: zip からインストール（Release ページからダウンロード）
# スペースを含まないパスに解凍してから:
dsh plugin --profile web add file:/<解凍先>/dsh-plugin-manager

# 方法 4: ローカルでビルド（このリポジトリをクローン）
pnpm build   # tsc + tsdown → lib/index.js（ホスト側）と lib/client.js（ブラウザ側）
dsh plugin --profile web add file:./dsh-plugin-manager
```

> その後 **DeepSeek Harness を再起動**し、**Ctrl+F5** を一度押します。設定 → プラグイン → プラグインマネージャー を開いてください。
> `lib/` の成果物はコミット済みなので、GitHub からのインストールにビルドは不要です。

## 機能

| 機能 | 説明 |
|------|------|
| 📚 バイリンガルカタログ | 195 以上の内蔵エントリ（名前 / 説明 / カテゴリ）を中国語・英語の両方で収録。英語 UI では英語を優先し、欠落時は中国語ではなく短縮名 + 英語の説明にフォールバック。プラグインごとのカスタマイズ付き |
| 🔘 ワンクリック切り替え | `~/.dsh/cordis.patch.yml`（グローバル層）に書き込み、DSH の HMR ウォッチャーが約 1 秒で再適用。有効化時は下位層を上書きする明示的な `disabled: false` を書き込む |
| ✏️ UI 内メモ編集 | 各カードの「メモを編集」で中国語名/説明を編集（`~/.dsh/plugin-manager/catalog.json` に保存）。ワンクリックでデフォルトに復元 |
| 🛡️ 安全ガード | ブートストラップ/トランスポート/設定シェルの行は「システム」としてロック。`!!js` 式の行は「式で制御」と表示 |
| 🔍 検索とフィルタ | 名前/説明/モジュールで検索、カテゴリで絞り込み、有効数のサマリー |
| 💾 バックアップと復元 | メモ + プラグイン一覧（プロファイルの依存関係/bundle）+ 有効化/無効化パッチを 1 つの JSON にエクスポート。インポートはマージ方式（既存エントリを削除しない）で、正確な再インストールコマンドを表示 |

## 仕組み

| 側 | ファイル | 役割 |
|----|----------|------|
| ホスト | `lib/index.js` | `dshPluginManager` cordis サービス（Typert リモート）を登録: `list` / `setEnabled` / `setOverride` / `removeOverride` / `exportBackup` / `importBackup`。切り替えはパッチファイルの外科的編集 — コメントと `!!js` 式を保持し、書き込み前に再読込して同時編集をマージ |
| ホスト | `lib/typert.host.js` | `./typert` をエクスポートし、typert-loader が**厳密な呼び出し定義**として登録。重要な修正: tsx ソース起動時、ゲートウェイと外部プラグインが typert-protocol の別コピーを持つことがあり、デコレータマーカーがコピー間で見えない（症状: 全呼び出しが 404）。厳密登録は共有レジストリを経由し、モジュールインスタンスの同一性問題を回避 |
| ブラウザ | `lib/client.js` | インジェクション不要の `ctx.get()` チャネルで `dshPluginManager` リモート名前空間をマウント（自己マウントのデッドロックを回避）し、`settings.section` スロットに入口を登録 |

> 実行時依存: `@deepseek-ai/cordis` と `@deepseek-ai/dsh-typert-protocol` は DSH の `profiles/node_modules` フォールバックリンクで解決され、pnpm の追加ダウンロードは不要です。

## カスタムメモ

任意のカードで **メモを編集** をクリック。両方のフィールドを空にして保存すると、そのプラグインのカスタマイズは削除されます。上級者は `~/.dsh/plugin-manager/catalog.json` を直接編集することもできます:

```json
{
  "@dsh-external/dsh-navbar": { "name": "对话导航条", "desc": "对话区右缘的消息节点导航" }
}
```

優先順位: 上書きファイル > 内蔵カタログ > 英語の短縮名。

## セキュリティ

本プラグインは DSH ホストのアクセス制御を使用します。DSH 0.2.1 以降では所有者の Peer だけが Remote 接続先を呼び出せます。他の Peer や切断済み Peer は拒否されます。旧ホストではそのバージョンの信頼境界が適用されます。画面にはローカル設定パスが表示されます。

## プロジェクト構成

```text
src/
  index.ts              ホスト側: PluginManagerGateway（list / setEnabled / setOverride / removeOverride）
  patch-file.ts         パッチファイルの外科的エディタ（純関数）
  catalog.ts            内蔵カタログ + システム保護セット
  types.ts              共有プレーンデータ型
  typert-host.ts        厳密エンドポイント登録アーティファクト（./typert）
  client/
    index.ts            ブラウザ側: リモート名前空間のマウント + タブ登録
    remote.ts           クライアントリモートアーティファクト（厳密 zod codec）
    PluginManagerTab.tsx タブ UI（一覧 / 切り替え / メモ編集）
    locales.ts          zh/en 辞書
cordis.patch.yml        bundle パッチ（plugin-manager 行を挿入）
lib/                    ビルド成果物（コミット済み。GitHub インストールはビルド不要）
tests/                  スモーク / エンドツーエンドテスト
```

## テスト

```bash
node tests/patch-file.smoke.mjs   # パッチエディタのスモークテスト 9 件
node tests/host-gateway.e2e.mjs   # ホストゲートウェイのエンドツーエンド（上書きファイルの内容を含む）
node tests/claims.e2e.mjs         # 通常 node と tsx ソース起動でのエンドポイント主張
```

> テストが起動対象とする DSH ホストパッケージ（dsh-app-boot、dsh-typert-\*、dsh-api-gateway など）は devDependencies で DSH `0.4.0-rc.2` 版に固定され、エントリパスはすべて `import.meta.resolve` で解決されます。ビルド・テスト・型チェックにローカルの DSH インストールは不要です。CI は凍結ロックファイル（0.4.0-rc.2 に解決）を使い、Node 22/24 で lint、typecheck、ビルド、テストを実行します。`engines.dsh` がまだ宣言している各バージョンは、隔離コピーで `node scripts/use-dsh-version.mjs <version>` を実行してから `pnpm install --no-frozen-lockfile`、`pnpm build`、`pnpm test` で個別に回帰確認します。

## 注意事項

- ブラウザ側プラグイン（ui-* / client-*）の無効化は、ページを更新するまで完全には反映されません;
- パッチファイルを手で編集する場合は行ブロック構造（列 0 の `- ` ダッシュ）を保ってください;
- アンインストール: `dsh plugin --profile web remove @txc2768651338/dsh-plugin-manager`。

---

## スター履歴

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

DeepSeek Harness の公開プラグイン機構で構築 — DeepSeek とは無関係です。

</div>
