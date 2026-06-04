[README.md](https://github.com/user-attachments/files/28592555/README.md)
# Training Ledger

筋トレのセット記録用の軽量Webアプリです。最初の画面は本日の入力です。

## Google Sheets連携

1. Googleスプレッドシートを作成します。
2. `拡張機能 > Apps Script` を開きます。
3. `apps_script.gs` の内容を貼り付けます。
4. エディタ上部の関数選択で `setupTrainingLedger` を選び、1回実行します。権限確認が出たら許可します。
5. `testAppendSample` を1回実行し、`TrainingLog` と `DebugLog` に行が増えるか確認します。
6. 初回は `デプロイ > 新しいデプロイ > ウェブアプリ` を選びます。
7. 既存のデプロイを更新する場合は、`デプロイ > デプロイを管理 > 編集` から `バージョン: 新バージョン` を選んで再デプロイします。
8. 実行ユーザーは自分、アクセス権は `全員` にします。URLを知っている人が送信できる形なので、URLは公開しないでください。
9. 発行されたWebアプリURLを、アプリの `設定 > Apps Script URL` に保存します。
10. アプリの `接続テスト` を押し、`TrainingLog` と `DebugLog` に行が増えるか確認します。

保存時は `TrainingLog` タブへ、セット単位で1行ずつ追記します。

履歴の編集・削除はアプリ内の履歴と集計を整える機能です。すでにGoogleシートへ送信済みの既存行は自動では編集・削除しません。

未送信一覧を正しく使うには、JSONP対応後の `apps_script.gs` を貼り替えて新バージョンで再デプロイしてください。
