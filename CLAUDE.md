# CLAUDE.md

`https://vizmock.com/` の入り口のリポジトリ（静的サイト、Cloudflare Workers）。著作権表示は「vizmock」（All rights reserved）。

## vizmock.com の分け方

ひとつのドメインの下に、サイトごとのリポジトリと Worker を並べる。どれも GitHub の `main` にプッシュすると、Cloudflare が自動で公開する。

| リポジトリ | URL | Worker | つなぎ方 |
|---|---|---|---|
| `ion000/vizmock`（これ） | `vizmock.com/`（下のどれにも当てはまらない URL） | `vizmock` | カスタムドメイン `vizmock.com` |
| `ion000/kikakousa` | `vizmock.com/kikakousa/*` | `kikakousa` | ルート `vizmock.com/kikakousa*` |
| `ion000/arasa` | `vizmock.com/arasa/*` | `arasa` | ルート `vizmock.com/arasa*` |
| `ion000/machining` | `vizmock.com/machining/*` | `machining` | ルート `vizmock.com/machining*` |
| `ion000/kyousou`（隠しページ） | `vizmock.com/kyousou/*` | `kyousou` | ルート `vizmock.com/kyousou*` |

- ルートは、同じホスト名のカスタムドメインより優先される（Cloudflare のドキュメント「Routes」）。なので、入り口はカスタムドメイン、各サイトはルートでつなぐ。
- Worker は URL のパスをそのまま受け取る。各サイトのリポジトリでは、公開するファイルを `kikakousa/` のようにサイトの名前のフォルダに入れる。
- ツールを足すときは、新しいリポジトリと Worker を作ってルート `vizmock.com/<名前>*` をつなぎ、入り口のカードとプロフィールの一覧・上のナビ・`public/sitemap.xml` に足す。

## 構成

公開するのは `public/` の中身だけ（`wrangler.jsonc` の `assets.directory`）。ビルドはない。

- `public/index.html` 入り口（動く図、公開しているもの、このサイトについて、つくっている人）。いちばん上の動く図は `assets/hero.js` が `svg#hs` に描く：1本の段付き軸が「図面 → 加工 → 粗さ → 公差」と進む。Ra の記号と円筒度の枠は図面の場面で出し、粗さ・公差の場面でも同じ場所に残す。絵は時刻 t だけで決まる（`draw(t)`、場面の始まりは `T`、止めて見せる時刻は `STILL`）。「動きを減らす」設定の人には止めて見せる。カードの図の動きは `vm.css`（乗せたとき・指の画面では見えたときに1回）。まだ公開していないものは、カードの下の帯（`.vm-soon`）に出す
- `public/assets/door.js`・`door.css` ゲーム「響層」（`/kyousou/`）への隠し入口。動く図のボタンを決まった順（`SEQ`）に押すと、2枚目の図面が開き、鳴らすと響層へ移る。動く図の右下の表題欄（`#tb`）が手がかり。一度開けた人には、一覧の下に帯（`#k3`）が出る（`localStorage` の `vizmock.sheet2`）。隠しページなので、ナビ・一覧・サイトマップ・プロフィールには載せない。`kyousou-wide.jpg`・`kyousou-tall.jpg` は響層の題名画面の絵
- `public/profile/index.html` プロフィール
- `public/contact/index.html` お問い合わせ（全サイト共通の窓口）。Formspree に送信する。フォームIDは `form#cf` の `data-id`（`xbgydabq`、送り先は vizmock 用の Gmail）。件名は「【vizmock】サイト名：種類」。各サイトからは `/contact/?site=kikakousa` のように来ると、「どのサイトについて」を選んだ状態で開く（`assets/contact.js` の対応表）
- `public/404.html` どのサイトにも当てはまらない URL の 404
- `public/sitemap.xml` 全体のサイトマップ（索引）。入り口のページは `sitemap-top.xml`、図鑑は `/kikakousa/sitemap.xml`（図鑑のリポジトリが持つ）。サイトマップを持たないサイト（表面粗さNAVI・機械加工ビジュアル図鑑）は `sitemap-top.xml` に書く
- `public/assets/site.css` 図鑑の `style.css` から、ここのページで使うルールだけを写したもの。`public/assets/vm.css` 入り口らしい見た目（一覧・アイコンなど）
- `public/favicon.svg`・`public/og.jpg`（SNS で共有したときの画像、1200×630）

## 決まりごと

- ビルドなし、ライブラリなし。パスは `/` から始まる絶対パス（`/kikakousa/` などほかのサイトへもリンクするため）。
- UI の文言はやさしい日本語で書く。「アプリ」とは書かない。
- SEO：題名は「調べられる言葉｜vizmock」の形。各ページに canonical（`https://vizmock.com/...`）、og:image（`summary_large_image`）、構造化データ（入り口は WebSite、プロフィールは ProfilePage、ほかは BreadcrumbList）を入れる。ページを足したら `sitemap-top.xml` にも足す。

## 確認

- `python3 -m http.server -d public` で開き、Playwright で PC（幅1200）とスマホ（幅390）のスクリーンショットを撮って確認する。ほかのサイトへのリンク（`/kikakousa/` など）は、ここでは開けない。
- 入り口・プロフィールを変えたら、プレビュー（claude.ai のアーティファクト、題名「vizmock（プレビュー）」）も更新する。作り方は図鑑のリポジトリの `tools/mkpreview.py`。

## サイト間でそろえること

- 左上の表記は「vizmock / サイト名」。アイコンは `/favicon.svg`。
- 同じ内容の数値（粗さなど）は、サイトどうしで食い違わせない。片方を変えたら、もう片方も見る。
- 図面の書き方は、幾何公差ビジュアル図鑑の「間違えやすい例」や表面粗さNAVI の案内と矛盾させない。

## まだ直していないもの（2026-12-30 の点検）

直したら、ここから消す。各サイトだけの項目は、それぞれのリポジトリの CLAUDE.md にある。

- 加工方法ごとの Ra の目安が、2つのサイトで食い違っている。どちらを基準の表にするかを、ユーザーに決めてもらってから直す。

  | 加工方法 | 機械加工ビジュアル図鑑 | 表面粗さNAVI |
  |---|---|---|
  | 荒削り | 6.3〜25 | 12.5〜25 |
  | 仕上げ旋削 | 0.8〜1.6 | 1.6〜3.2 |
  | 研削 | 0.2〜0.8 | 0.4〜1.6（精密研削 0.1〜0.4） |
  | ホーニング | 0.1〜0.4 | 0.1〜0.8 |
  | ラップ | 0.05〜0.2 | 0.025〜0.2 |

- 入り口の説明文が幾何公差だけに触れている。表面粗さと機械加工を足す。README にも機械加工ビジュアル図鑑を足す。
- `sitemap-top.xml` に、機械加工ビジュアル図鑑の18の加工法のページがない。

## 載せないこと

- 会社が副業禁止なので、仕事の依頼の案内・料金・収益化に関する文言は載せない（お問い合わせの種類にも入れない）。広告を入れる話が出たら、就業規則の確認を先にすすめる。
- プロフィールには、本人から聞いたこと（機械設計、経験10年）とサイトから分かることだけを書く。経歴や気持ちを作って書かない。

## Git

- プッシュはユーザーが頼んだときだけ。
- コミットの名前は `Kazuki` / `ion000@users.noreply.github.com`。
