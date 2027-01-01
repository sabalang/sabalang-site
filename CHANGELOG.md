# 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

SabaLang公式サイトの主な変更を記録します。形式は Keep a Changelog です。サイト版は本体 SabaLang の公開版とは独立して管理し、本体版の表示・配布情報は公開済みの本体リリースに合わせます。日本語版が正本です。

## バージョン一覧

| 版 | 日付 | 主なハイライト |
| --- | --- | --- |
| `[Unreleased]` | — | 公式サイト・プレイグラウンド・README等の全面再設計 |
| [`0.38.1`](#0381---2027-01-01) | 2027-01-01 | サイトのみ: 初回配色をOS設定に連動（本体公開版はv0.38.0のまま） |
| [`0.38.0`](#0380---2026-12-31) | 2026-12-31 | 本体 v0.38.0 追随・日本語正本化・CI刷新・画像追加 |
| [`0.37.0`](#0370---2026-12-29) | 2026-12-29 | 本体リポジトリから分離・初回公開構成 |

## [Unreleased]

### 変更

- 公開済みリリースに合わせて版表記・導入案内を同期（`index.html`・`playground.html`・`README(.en).md`・`docs/release-draft(.en).md`）
  - 本体表記・ダウンロードリンク・バイナリサイズ・更新履歴を `v0.39.4` へ更新（全7 IR VMの `property` 評価順修正を反映。`v0.39.2`・`v0.39.1` の履歴表記は保持）
  - 導入タブに1行インストーラー（`install.sh` / `install.ps1`）、`saba self-update --check`、リリース添付の Homebrew/Scoop 定義テンプレート（外部 tap/bucket 未公開）の案内を追加
  - VS Code 拡張の案内を `v0.3.4`（Marketplace `i-mabu.sabalang` / `sabalang-vscode-0.3.4.vsix`）へ更新
  - ドキュメント・版表記同期のみのため、新規サイト版タグの繰り上げは未実施
- 公式サイト（`index.html` / `style.css` / `main.js`）を再設計
  - 2カラムヒーローとタブ切替コードプレビュー（`ping.saba` / `greeting.saba` / エラー例）
  - 公開済み `v0.38.0` の Go/Rust 単体バイナリ4環境ダウンロード表・`SHA256SUMS` 検証・PyPI 切替タブ
  - `assets/sabalang-flow.jpg` と `assets/sabalang-docs.jpg` のビジュアル統合
  - CLI コマンド表のオフライン／実接続フィルタ、ナビゲーションの scrollspy、FAQ アコーディオン
  - 更新履歴に `v0.38.0` と `v0.37.1` を反映し、`v0.36.0` 以前を表形式で折りたたみ表示
  - VS Code 拡張の案内を最新リリース `v0.3.2`（Marketplace `i-mabu.sabalang` / VSIX）へ更新
  - `Getting Started (English)` のリンク先を `GETTING_STARTED.en.md` へ修正
- プレイグラウンド（`playground.html` / `playground.js`）を IDE 風2ペイン構成・対応比較表へ再設計（行数/文字数表示、状態バッジ、`Ctrl/Cmd+Enter` 実行ショートカット追加。外部通信なし・`textContent` 出力を維持）
- `README.md` / `README.en.md`、`CONTRIBUTING.md` / `CONTRIBUTING.en.md`、`SECURITY.md` / `SECURITY.en.md`、`docs/release-draft.md` / `docs/release-draft.en.md` を表形式で読みやすく再構成

## [0.38.1] - 2027-01-01

### 変更

- 初回表示のテーマをOSの `prefers-color-scheme` に合わせ、保存済みの利用者選択（深海 / 浅瀬）がある場合はそちらを優先するようにした（トップページ・プレイグラウンド共通）
- サイト専用の patch 版。本体の最新公開版は引き続き `v0.38.0` で、コード表示・本体版表記・ダウンロード情報は変更しない

## [0.38.0] - 2026-12-31

### 追加

- `robots.txt` と `sitemap.xml`（トップとプレイグラウンド）を追加し、CI で確認するようにした
- 相対リンク切れ検査（`scripts/check_links.py`）、`CONTRIBUTING` / `SECURITY`（日本語正本・英語版）、リリース準備の下書き（`docs/release-draft.md`）を追加した
- Open Graph / Twitter カード画像を追加した
- README・ドキュメントへバナー画像・説明画像・流れ図を追加した

### 変更

- 表示版を本体 `v0.38.0` へ追随させ、導入コマンドを PyPI 形式（`pipx install "sabalang[discord]"`）へ切り替えた
- README を日本語正本（`README.md` / `README.en.md`）へ統一し、相互リンクと参照を更新した
- CI を Node.js 24・Python 3.13 へ更新し、手動実行・同時実行打ち切り・相対リンク検査を追加した。Dependabot は週次・グループ化・上限3件に統一した
- テスト手順と報告先を README へ明記した

## [0.37.0] - 2026-12-29

### 追加

- 本体リポジトリから独立した公式サイトリポジトリとして分離
- 本体 `v0.37.0` 相当のサイト内容へ同期
- VS Code 拡張 VSIX 導入手順の参照先とバージョン表記（0.3.0）を修正
