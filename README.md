# VoiceMC Official Website (`vcmc.jp`)

Simple Voice Chat 対応の Minecraft サーバー **VoiceMC**（[https://www.vcmc.jp/](https://www.vcmc.jp/)）の公式ホームページリポジトリです。

## 構成 (Structure)

- `index.html` — トップページ（サーバー紹介、参加手順、リアルタイムサーバーステータス、ギャラリー、サポート案内）
- `rules.html` — サーバールール・禁止事項・配信ガイドライン（ゲーム内 `/rules` プラグインとも連携）
- `commands.html` — Wiki の「コマンド一覧」へ転送するだけのページ（古いリンクのため）。コマンドの一覧は Wiki で管理し、ナビやフッターの「コマンド」も Wiki を開く
- `vote.html` — 投票案内・投票ショップの使い方
- `screen.html` — スクリーンの Mod（vcmc-screen）の配布ページ。Mod は `files/` に置く（利用条件は jar の中の `LICENSE.txt`。このリポジトリの MIT ライセンスの対象ではない）。Mod を更新したら、ファイルとページの版・リンクを直す
- `gallery.html` — ギャラリー（スクリーンショットを全部並べるページ。トップの「もっと見る」から開く）
- `404.html` — カスタム 404 エラーページ
- `style.css` — 全体スタイルシート（デザインコンセプト「Night Broadcast」、昼 / 夜テーマ対応、レスポンシブデザイン）
- `main.js` — 共通スクリプト（テーマ切替、モバイルナビゲーション、タブ切替、スクロールアニメーション、クリックでコピー）
- `gallery.js` — ギャラリーの画像の一覧（`VCMC_GALLERY`）と、サムネイルの並べ方・拡大表示（トップと `gallery.html` で使う）
- `i18n.js` — 多言語対応（英語・简体中文・繁體中文（台灣）・繁體中文（香港）の翻訳表と、翻訳を当てる処理）
- `images/` — アイコンおよびスクリーンショットの元画像（PNG）
- `images/opt/` — サイト表示用に軽量化した画像（スクリーンショットの AVIF 版 `*-960.avif` / `*-1920.avif`、ロゴ `logo-mark.avif`、ステータス欄のアイコン `icon-192.avif`）。
  ファビコン `favicon-192.png` と iOS のホーム画面用 `apple-touch-icon.png` は、AVIF に対応していないので PNG のまま
  シェアしたときに出る画像 `og-castle-dusk-1200x630.jpg`（1200×630）も、X や Discord が AVIF を表示できないので JPEG
- `robots.txt` / `sitemap.xml` — 検索エンジン向けの案内とページの一覧（ページを足したら `sitemap.xml` も直す。URL は `.html` を付けない形）
- `llms.txt` — AI（ChatGPT・Claude・Perplexity などの検索）向けの、サーバーの説明とページの案内。サーバーの内容が変わったら、ここも直す
- `_headers` — 返すときに足すヘッダー（`llms.txt` の文字コード）。このファイル自体は公開されない
- `cb18db89ddc9f8c50471bdf5725c8df8.txt` — IndexNow のキー（公開して使うもの）。公開のたびに Actions が、サイトマップの URL を IndexNow（Bing・Yandex・Seznam・Naver など）に知らせる

トップの `<head>` の `yandex-verification`・`seznam-wmt` は、Yandex Webmaster・Seznam Webmaster でサイトの持ち主だと確かめるための印です（消すと確認が外れます）。Google と Bing は、vcmc.jp 全体を Search Console・Bing Webmaster Tools に登録してあります。

各ページの `<head>` には、`canonical`（`https://www.vcmc.jp/` の `.html` を付けない URL）と、シェア用の画像を書いています。トップには構造化データ（JSON-LD。運営・サイト・ゲームサーバー）もあります。

## 画像の追加 (Adding images)

画像の名前は、写っているものが分かる英語の小文字とハイフン（例: `castle-sunset`、`night-market-2`）にします。日本語や全角文字、撮影日時だけの名前は使いません。

ギャラリーに画像を追加するときは、次のようにします。

1. 元画像を `images/名前.png` に置く
2. 軽量版を `images/opt/名前-1920.avif`（横 1920px、画質 55）と `images/opt/名前-960.avif`（横 960px、画質 50）として作る
3. `gallery.js` の `VCMC_GALLERY` の先頭に `'名前'` を足す（新しいものが上）。
   トップのギャラリーには毎回ランダムに 6 枚、`gallery.html` には全部が出ます。トップの「もっと見る（全 N 枚）」の枚数も自動で変わります

軽量版を作らずに `'images/ファイル名.png'` のようにパスを書いても表示されますが、重くなります。

## 多言語対応 (Languages)

表示言語は、ブラウザの設定言語から自動で選ばれます。対応していない言語のブラウザでは英語で表示されます。ヘッダーの地球アイコンから手動で切り替えることもでき、選んだ言語は保存されます。URL に `?lang=en` のように付けて言語を指定することもできます（`ja` / `en` / `zh-CN` / `zh-TW` / `zh-HK`）。

翻訳は `i18n.js` の表にまとまっています。各行は `[日本語, English, 简体中文, 繁體中文（台灣）, 繁體中文（香港）]` の順で、香港の列を省略すると台灣と同じ文が使われます。

- ページの HTML に書かれている日本語が原文です。表の1列目と完全に一致した文だけが翻訳されます。
- HTML の日本語を書き換えたときは、表の1列目も同じ文に直してください。一致しない文は日本語のまま表示されます。
- 文の途中に `<b>` や `<a>` などのタグがある場合は、タグごと1列目に書きます。

## ライセンス (License)

このプロジェクトは [MIT License](./LICENSE) のもとで公開されています。
