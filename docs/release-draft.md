# リリース準備の下書き

[日本語](release-draft.md) | [English](release-draft.en.md)

SabaLang公式サイトの次回リリース準備の下書きです。日本語版が正本です。この下書き自体は公開物ではなく、タグ付け・リリース公開・本番反映は承認後に別途行います。

## 追随対象バージョン

| 対象 | バージョン | 参照 |
| --- | --- | --- |
| 言語本体（`sabalang/sabalang`） | `v0.38.0` | [Release v0.38.0](https://github.com/sabalang/sabalang/releases/tag/v0.38.0) |
| VS Code 拡張（`sabalang/vscode-sabalang`） | `v0.3.2` | [Release v0.3.2](https://github.com/sabalang/vscode-sabalang/releases/tag/v0.3.2) |
| 公式サイト（`sabalang/sabalang-site`） | サイト単独の版番号なし | 変更正本: [CHANGELOG.md](../CHANGELOG.md) `[Unreleased]` |

> 注意: `main` へのマージで Vercel 本番デプロイが走ります。表示版・ダウンロードファイル名・VSIX ファイル名が公開済み版と一致していることを確認してからマージしてください。未マージの機能（別 PR 進行中の1行インストーラー等）は公開後に反映します。

## 公開前チェック

| 状態 | チェック項目 |
| --- | --- |
| [ ] | `CHANGELOG.md` の `[Unreleased]` を対象版・日付の節へ移し、空の `[Unreleased]` を残す |
| [ ] | 表示版・ダウンロードリンク・VSIX ファイル名（`0.3.2`）が公開済みリリースと一致している |
| [ ] | `node --check *.js` / `python3 -m unittest discover -s test` / `python3 scripts/check_links.py` がすべて通っている |
| [ ] | デスクトップ・モバイル・深海/浅瀬テーマの両方で目視確認済み |
| [ ] | 公開順序（本体 → 拡張 → サイト）と本番反映の影響を確認済み |

## リリースノート下書き（Misskey形式）

### Note

- Enhance: SabaLang公式サイトとプレイグラウンド、README・ドキュメント群を再設計しました。詳細はCHANGELOGを見てください

### General

- Enhance: `v0.38.0` 単体バイナリ（Go/Rust 4環境）のダウンロード表、タブ切替コードプレビュー、CLIフィルタ、2ペイン型プレイグラウンド、表形式ドキュメントへ刷新しました

### Verification

- Enhance: JS構文確認・単体テスト・相対リンク検査・ブラウザ表示確認の結果を公開時にここへ記録します

### Assets

- Enhance: 静的サイトのため配布バイナリ成果物なし（Vercel本番デプロイ対象）
