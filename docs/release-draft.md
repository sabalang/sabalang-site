# 📌 リリース準備の下書き

[日本語](release-draft.md) | [English](release-draft.en.md)

SabaLang公式サイトの次回リリース準備の下書きです。日本語版が正本です。
この下書き自体は公開物ではありません。タグ付け、リリース公開、
マーケットプレイス公開、本番反映は、承認後に別途行います。

- 対象: 本体v0.37.1追随分（サイト単独の版番号なし）
- 変更内容の正本: [CHANGELOG.md](../CHANGELOG.md) の `[Unreleased]`
- 注意: `main` へのマージでVercel本番デプロイが走るため、マージ前に表示版・導入コマンド・VSIXファイル名が本体と拡張の公開済み版と一致するか確認する。拡張0.3.1のVSIX案内を含む場合は、拡張のリリース後にマージする。

## ✅ 公開前チェック

- [ ] CHANGELOGの `[Unreleased]` を対象版・日付の節へ移し、空の `[Unreleased]` を残す
- [ ] 版表記（README、サイト表示、package.json、VSIXファイル名）が一致している
- [ ] テスト、ビルド、相対リンク検査が通っている
- [ ] リリースノート本文をCHANGELOGから起こし、検証結果と成果物を明記する
- [ ] 公開順序（本体→拡張→サイト等）と、マージによる本番反映の有無を確認する

## 📝 リリースノート下書き（Misskey形式）

### Note

- Enhance: SabaLang公式サイトの更新です。詳細はCHANGELOGを見てください

### General

- Enhance: 日本語正本化（README・CONTRIBUTING・SECURITY・docs）と、CI・依存関係の最新化を含みます

### Verification

- Enhance: テスト、ビルド、相対リンク検査の結果を公開時にここへ記録します

### Assets

- Enhance: 成果物がある場合はファイル名とSHA256SUMSをここへ記録します
