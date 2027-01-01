![SabaLang バナー：紺色の波を泳ぐ鯖とチャット吹き出し](assets/sabalang-banner.jpg)

# SabaLang 公式サイト

[日本語](README.md) | [English](README.en.md)

Discordbot専用の初心者向け言語 [SabaLang](https://github.com/sabalang/sabalang) の公式サイト・プレイグラウンドです。静的 HTML / CSS / JS のみで構成されており、ビルドは不要です。

![SabaLang の流れ図：書く、確かめる、変換する、動かす](assets/sabalang-flow.jpg)

## 概要

| 項目 | 内容 |
| --- | --- |
| 公開URL | https://sabalang.vercel.app |
| プレイグラウンド | https://sabalang.vercel.app/playground（`playground.html` / `playground.js`） |
| 追随中の本体版 | [`v0.39.4`](https://github.com/sabalang/sabalang/releases/tag/v0.39.4)（2027-01-01 公開） |
| サイト版（直近タグ） | `0.38.1`（サイト専用。ドキュメント同期のみのため新規サイト版タグは未作成） |
| 追随中の拡張版 | [`vscode-sabalang v0.3.4`](https://github.com/sabalang/vscode-sabalang/releases/tag/v0.3.4) |
| 公開基盤 | Vercel プロジェクト `sabalang`（Root Directory: リポジトリ直下） |
| テーマ | 初回はOS設定（`prefers-color-scheme`）に合わせ、保存済みの選択があれば「深海」/「浅瀬」を優先 |
| 構成 | 静的 HTML / CSS / JS（ビルド不要・外部スクリプトなし） |
| 正本方針 | 言語仕様・手順の正本は [`sabalang/sabalang`](https://github.com/sabalang/sabalang)。本サイトは入口と要約に徹する |
| ライセンス | [MIT License](LICENSE) |

## 本体 v0.39.4 の配布形態（サイト掲載範囲）

サイト上では公開済みの `v0.39.4` リリースと `vscode-sabalang v0.3.4` のみ案内しています。

| 配布形態 | 対象環境 | Python | 備考 |
| --- | --- | --- | --- |
| 1行インストーラー | Linux (amd64 / arm64)・macOS (arm64)・Windows (amd64) | 不要 | `install.sh` / `install.ps1`（`SHA256SUMS` 検証・PATH 設定・`saba self-update` 対応） |
| Go 単体バイナリ | Linux (amd64 / arm64)・macOS (arm64)・Windows (amd64) | 不要 | `saba-<os>-<arch>`、`SHA256SUMS` で検証可 |
| Rust 単体バイナリ | Linux (amd64 / arm64)・macOS (arm64)・Windows (amd64) | 不要 | `saba-rust-<os>-<arch>`、メディア強化・Win SQLite書込・DAVE/映像コア※ |
| PyPI（参照実装） | Python 3.11+ | 必要 | `pipx install "sabalang[discord]"`（wheel / sdist 配布あり） |
| Homebrew / Scoop 定義 | リリース添付テンプレート | — | `saba.rb` / `saba-rust.rb` / `saba.json` / `saba-rust.json`（外部 tap/bucket は未公開） |
| VS Code 拡張 | VS Code（`i-mabu.sabalang`） | — | Marketplace または GitHub Release の `sabalang-vscode-0.3.4.vsix` |

> ※ Rust 単体版の DAVE・映像操作（`start_video` / `stop_video`）はモック検証済みで、実 Discord 確認は未実施です。

## プレイグラウンドの前提

| 項目 | 挙動 |
| --- | --- |
| ネットワーク接続 | Discord へ接続しない。入力はブラウザ外へ送信しない |
| 秘密値の扱い | トークンらしき文字列を検出すると値を表示せず実行を停止する |
| 出力の安全性 | `textContent` のみで出力し、HTML として解釈しない |
| 未対応構文 | ボタン・モーダル・定時実行などは「未対応」と明示し、本体 `saba check` を案内する |

## ファイル構成

| パス | 役割 |
| --- | --- |
| `index.html` | 公式サイト本体（コードプレビュー・v0.39.4 1行インストーラー/配布表・構文/CLI表・安全機構・サンプル・7言語表・更新履歴・FAQ） |
| `playground.html` | ブラウザ内完結プレイグラウンド（2ペイン構成・対応比較表） |
| `style.css` | 深海 / 浅瀬テーマ共通スタイル・レスポンシブ設計 |
| `main.js` | テーマ切替・コピー・タブ切替・CLIフィルタ・scrollspy・控えめな泡と出現演出 |
| `playground.js` | 字句解析・簡易検査・dry-run相当の純粋関数と画面接続 |
| `assets/` | バナー・流れ図・説明画像（`sabalang-banner.jpg` / `sabalang-flow.jpg` / `sabalang-docs.jpg`） |
| `test/test_playground.py` | プレイグラウンドの静的整合・安全前提・純粋関数テスト |
| `scripts/check_links.py` | Markdown / HTML の相対リンク切れ検査 |
| `robots.txt` / `sitemap.xml` / `vercel.json` | SEO・Vercel クリーンURL設定 |

## ローカル確認と検証

| 目的 | コマンド |
| --- | --- |
| ローカル表示 | `python3 -m http.server 8000 --directory .` |
| JS 構文確認 | `for f in *.js; do node --check "$f"; done` |
| 単体テスト | `python3 -m unittest discover -s test` |
| 相対リンク検査 | `python3 scripts/check_links.py` |

## 報告先の振り分け

| 対象 | 報告先 |
| --- | --- |
| サイトの表示崩れ・文言・プレイグラウンドの不具合 | このリポジトリの [Issues](https://github.com/sabalang/sabalang-site/issues) |
| 言語本体・バイナリ・仕様の不具合や要望 | [`sabalang/sabalang` Issues](https://github.com/sabalang/sabalang/issues) |
| VS Code 拡張の不具合や要望 | [`sabalang/vscode-sabalang` Issues](https://github.com/sabalang/vscode-sabalang/issues) |
| セキュリティ上の問題（非公開） | [SECURITY.md](SECURITY.md) の手順で非公開報告 |

## ドキュメント

| 内容 | 日本語（正本） | English |
| --- | --- | --- |
| コントリビューション | [CONTRIBUTING.md](CONTRIBUTING.md) | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) |
| セキュリティポリシー | [SECURITY.md](SECURITY.md) | [SECURITY.en.md](SECURITY.en.md) |
| 更新履歴 | [CHANGELOG.md](CHANGELOG.md) | [CHANGELOG.en.md](CHANGELOG.en.md) |
| リリース準備下書き | [docs/release-draft.md](docs/release-draft.md) | [docs/release-draft.en.md](docs/release-draft.en.md) |
| 言語本体マニュアル | [`sabalang/sabalang` README.md](https://github.com/sabalang/sabalang/blob/main/README.md) | [`README.en.md`](https://github.com/sabalang/sabalang/blob/main/README.en.md) |
