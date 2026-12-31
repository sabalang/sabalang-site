![SabaLang バナー：紺色の波を泳ぐ鯖とチャット吹き出し](assets/sabalang-banner.jpg)

[日本語](README.md) | [English](README.en.md)

# 📌 SabaLang公式サイト

![SabaLang の流れ図：書く、確かめる、変換する、動かす](assets/sabalang-flow.jpg)

SabaLangの公式サイトです。静的HTML/CSS/JSのみで、ビルドは不要です。

- 置き場所: 専用リポジトリ `sabalang/sabalang-site`。言語本体と
  ドキュメントの正本は `sabalang/sabalang` で、サイトは入口と要約
- 公開: Vercelプロジェクト `sabalang`（Root Directory: リポジトリ直下）
- デザイン: 鯖モチーフ（深海の青緑＋銀）。ライトテーマ「浅瀬」へ切替可能
- 公開URL: https://sabalang.vercel.app
- プレイグラウンド: `playground.html` / `playground.js`。
  ブラウザ内だけで完結する簡易検査とdry-run相当で、Discordへ
  接続せず入力も外部送信しない。対応範囲外は未対応と表示する
- 内容の正本はリポジトリ側のドキュメント。サイトは入口と
  要約に徹し、詳しい手順は各ドキュメントへリンクする
- 英語ドキュメントは `README.en.md`（英語ガイド）と
  `examples/README.en.md`（サンプル索引の英語版）が入口で、
  日本語版が正本という前提は変わらない

ローカル確認:

```bash
python3 -m http.server 8000 --directory .
```

## 開発と報告先

変更前にテストを実行してください。

```bash
for f in *.js; do node --check "$f"; done
python3 -m unittest discover -s test
```

サイトに表示するバージョンは本体リリースに追随します。
サイトの不具合・表記の問題はこのリポジトリのイシューへ、
言語本体の不具合・要望は
[本体リポジトリ](https://github.com/sabalang/sabalang/issues) へ
お願いします。

## 📚 ドキュメント

- [コントリビューション](CONTRIBUTING.md) / [セキュリティ](SECURITY.md)
- [更新履歴](CHANGELOG.md)
- [リリース準備の下書き](docs/release-draft.md)
