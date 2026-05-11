# ops-automation-gas

Google Apps Script（GAS）を活用した業務自動化ツール集です。
実務で設計・導入したツールをポートフォリオとして公開しています。

## ツール一覧

### 📋 [form-automation](./form-automation/)
**サンプル送付依頼フォーム＋GAS自動化**

Googleフォームで送付依頼を受け付け、GASで担当部署へ自動メール送信するシステム。
チャットでのバラバラな依頼を標準化し、確認工数をゼロにした。

- Googleフォーム送信 → GAS起動 → 自動メール送信 → スプシ記録
- 送付依頼・変更・キャンセルをフォーム2種で一元管理
- 実務導入済み

## 使用技術

| 技術 | 用途 |
|---|---|
| Google Apps Script | フォーム連携・メール自動送信・スプシ転記 |
| Googleフォーム | 入力標準化 |
| Gmail API（GAS経由） | 自動メール送信 |
| スプレッドシート | データ管理 |

## 作者

Mizue Oishi  
業務改善・AI活用推進 / Google Workspace自動化
