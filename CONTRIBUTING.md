# コントリビューション

![SabaLang 説明画像：鯖と吹き出し・音声波形・盾](assets/sabalang-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

SabaLang公式サイトへの関心をありがとうございます。ドキュメントは日本語版が正本です。

## 不具合・提案の報告先

| 内容 | 報告先 |
| --- | --- |
| サイト表示・文言・プレイグラウンドの不具合や提案 | [`sabalang/sabalang-site` Issues](https://github.com/sabalang/sabalang-site/issues) |
| 言語本体・バイナリ・IR・サンプルの問題 | [`sabalang/sabalang` Issues](https://github.com/sabalang/sabalang/issues) |
| VS Code 拡張の問題 | [`sabalang/vscode-sabalang` Issues](https://github.com/sabalang/vscode-sabalang/issues) |
| 脆弱性（非公開報告） | [SECURITY.md](SECURITY.md) の手順を使用 |

報告時は **版・OS・再現手順・期待結果と実際の結果** を添えてください。トークンや個人情報などの秘密値は絶対に貼らないでください。

## 変更の手順

| ステップ | 内容 |
| --- | --- |
| 1. ブランチ作成 | `main` から作業ブランチを切る（`main` へ直接 push しない） |
| 2. 小さく修正 | 変更範囲を絞り、挙動が変わる場合は `test/` へテストを追加する |
| 3. ローカル検証 | 下表の3コマンドをすべて通す |
| 4. PR 作成 | 何をなぜ変えたかを明記して PR を作成し、CI の `check` 通過後にレビューを受ける |

## ローカル検証コマンド

| 検証項目 | コマンド |
| --- | --- |
| JS 構文確認 | `for f in *.js; do node --check "$f"; done` |
| 単体テスト | `python3 -m unittest discover -s test` |
| 相対リンク検査 | `python3 scripts/check_links.py` |

## ドキュメント・コード規約

| 項目 | 規約 |
| --- | --- |
| ドキュメント正本 | 日本語版を正本（`*.md`）、英語版を `*.en.md` に配置する |
| 表記・整合 | サイト上のバージョン・配布物は **公開済みリリース** のみに限定する |
| プレイグラウンド | 外部通信・外部スクリプト・`innerHTML` を入れず、`textContent` で出力する |
| コメント | コード内コメントは絵文字付き1行形式（日本語本文）を基本とする |
| 本番反映 | `main` へのマージで Vercel 本番デプロイが実行されるため承認後にマージする |
