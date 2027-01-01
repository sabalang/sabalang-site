# セキュリティポリシー

![SabaLang 説明画像：鯖と吹き出し・音声波形・盾](assets/sabalang-docs.jpg)

[日本語](SECURITY.md) | [English](SECURITY.en.md)

## 脆弱性の報告方法

公開イシューでは報告せず、非公開チャネルをご利用ください。本物のトークンや秘密値は絶対に報告本文へ含めないでください。

| 優先度 | チャネル | 手順 |
| --- | --- | --- |
| 1（推奨） | GitHub 非公開脆弱性報告 | リポジトリの **Security** タブ → **Report a vulnerability** |
| 2（代替） | 連絡窓口のみ尋ねるイシュー | 詳細を含めず、非公開の連絡方法だけを尋ねるイシューを作成 |

## 対象範囲

| 区分 | 内容 | 報告先 |
| --- | --- | --- |
| 対象 | 本サイトにおける秘密値漏洩、意図しない外部送信・接続、細工入力による XSS・クラッシュ・任意コード実行 | このリポジトリの非公開報告 |
| 別窓口 | 言語本体・単体バイナリ・音声サイドカーの脆弱性 | [`sabalang/sabalang` SECURITY.md](https://github.com/sabalang/sabalang/blob/main/SECURITY.md) |
| 別窓口 | VS Code 拡張の脆弱性 | [`sabalang/vscode-sabalang`](https://github.com/sabalang/vscode-sabalang) の非公開報告 |

## プレイグラウンドの安全保証

| 項目 | 設計上の保証 |
| --- | --- |
| 外部通信 | `fetch` / `XMLHttpRequest` / `WebSocket` / `sendBeacon` 等を持たず、CI テストで検証 |
| 外部スクリプト | 外部 CDN スクリプトを読み込まない（CI テストで検証） |
| 入力・出力 | 出力は `textContent` のみを使用し、`innerHTML` は使わない |
| トークン保護 | トークンらしき文字列を検出した場合は値を出さずに実行を停止する |

## 対応方針

小さな個人プロジェクトのため、応答・修正には時間がかかる場合があります。修正は可能な範囲で次回リリースに含めます。
