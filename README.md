# Wortreise を自分の iPhone アプリにする方法

**Wortreise 4.3** — 全1,761語に音声付きの例文、聞き取り＆書き取り（ディクテーション）と英→独の作文練習。大きく入り組んだ世界：36の街区（1章＝1街区）、440人以上の住人。1人が教えるのは単語約7個か文法の一部だけ。1,700語以上、文法練習360問以上、全文KI音声。

このフォルダの中身をインターネット上に置き、Safari から「ホーム画面に追加」すると、
Wortreise がアイコン付きの全画面アプリとして iPhone で動きます。
一度開けばオフラインでも遊べます。Mac も Apple の開発者登録も要りません。

## 1. GitHub Pages に置く（無料・約5分）

1. https://github.com にログインし、右上の「+」→ **New repository**
2. Repository name に `wortreise` と入れて **Create repository**
3. 次の画面で **uploading an existing file** をクリック
4. このフォルダの中身を全部ドラッグ＆ドロップ
   （index.html、sw.js、manifest.webmanifest、png 4つ、woff2 フォント 3つ）
5. 下の **Commit changes** を押す
6. リポジトリの **Settings → Pages** を開き、
   Source を **Deploy from a branch**、Branch を **main / (root)** にして **Save**
7. 1〜2分後、`https://（あなたのユーザー名）.github.io/wortreise/` で開けるようになります

自分のサイトに `wortreise` フォルダとしてアップロードしても同じように動きます（https が必要です）。

## 2. iPhone のホーム画面に追加

1. iPhone の **Safari** で上の URL を開く
2. 共有ボタン（□↑）→ **ホーム画面に追加** → **追加**
3. ホーム画面の Wortreise アイコンから起動します（全画面・オフライン対応）

## 3. セーブについて

- **自動保存**：歩いている間・クイズの後・アプリを閉じる時に自動で保存されます。
  ホーム画面から開くアプリの保存データは Safari とは別に保管されます。
- **ファイルにバックアップ（おすすめ）**：アプリ内の **Reisepass（パスポート）→ In Datei speichern**
  → **「ファイル」に保存** → iCloud Drive を選ぶ。
  機種変更やアプリを消した時も、**Datei laden** でそのファイルを選べば元に戻ります。
- **セーブコード**：Code kopieren でコードをメモアプリに貼っておく方法も使えます。

これまで claude.ai 上で遊んでいた進み具合を引き継ぐには、
claude.ai 版で **Code kopieren** → ホーム画面版で **Code laden** に貼り付けてください。

## 4. ゲームを更新したとき

新しい index.html をアップロードし、`sw.js` の 1 行目の `wortreise-2.1` を
`wortreise-2.2` のように変えてアップロードします。次にアプリを開いた時（2回目の起動時）に新しい版になります。
セーブデータは消えません。
