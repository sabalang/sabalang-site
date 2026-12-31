# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

SabaLang公式サイトの主な変更を記録します。形式は
Keep a Changelog、版は本体SabaLangのリリース版に追随します。
日本語版が正本です。

## [Unreleased]

## [0.38.0] - 2026-12-31

- 表示版を本体v0.38.0へ追随させた

- docs・CONTRIBUTING・SECURITY等へ説明画像と流れ図を追加しました。
- READMEへ生成バナー画像を追加しました。

### 追加

- `robots.txt` と `sitemap.xml`（トップとプレイグラウンド）を追加し、CIで確認するようにした
- 相対リンク切れ検査（`scripts/check_links.py`）、CONTRIBUTING・SECURITY（日本語正本・英語版）、リリース準備の下書き（`docs/release-draft.md`）を追加した
- Open Graph / Twitterカード画像を追加した

### 変更

- READMEを日本語正本に統一した（日本語を `README.md`、英語を `README.en.md` とし、相互リンクと参照を更新）
- 表示版と導入コマンドを本体v0.37.1へ追随させ、導入コマンドをPyPI形式へ切り替えた
- CIをNode.js 24・Python 3.13へ更新し、手動実行と同時実行の打ち切り、相対リンク検査を追加した。Dependabotは週次・グループ化・上限3件にそろえた
- テスト手順と報告先をREADMEへ明記した

## [0.37.0] - 2026-12-29

### Added

- Initial standalone repository, split from the core repository.
- Synced with the core v0.37.0 site content.
- Fixed the VSIX install instructions to point at the extension
  repository and version 0.3.0.
