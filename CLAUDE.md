# AIつくるラボ（ブログ）運用ルール

非エンジニア向けに「AIで作って公開する」方法を解説するアフィリエイトブログ。
公開URL: https://ai-tsukuru-lab.github.io/ai-blog/ （GitHub Pages, main ブランチの /docs を配信）

## 構成
- `content/*.md` … 記事（front matter: title, description, date）。`page: true` は固定ページ
- `site.config.mjs` … サイト設定とアフィリエイトリンク
- `build.mjs` … `npm run build` で `docs/` を生成（docs/ もコミットする）
- `TOPICS.md` … 記事ネタの候補リスト。書いたらチェックを付ける
- `social/queue.md` … X投稿文の下書き（新しいものを上に追記）。各投稿は1行目を【Claude】にし、Xの文字数（全角2・URL23換算で280以内）に収める
- `social/schedule-YYYY-MM-DD.md` … 運営者がXで予約投稿するための週間リスト（毎週日曜に翌週分を作る。1日2本まで、12:15と21:00）

## 記事を書くときのルール（必須）
1. 公式ドキュメントで確認できる事実だけを書く。料金・仕様は断定せず「公式で最新情報を確認」と添える
2. 使っていない商品の体験談・架空のレビュー・架空の数字は書かない
3. 他のブログの文章をコピーしない。オリジナルの構成と文章で書く
4. 読者は非エンジニア。専門用語には一言説明を添え、手順は番号付きで画面の言葉どおりに
5. 広告ボタンは `{{aff:キー|ボタン文言}}` で入れる。キーは `site.config.mjs` の affiliates にあるものだけ。押し売りせず、読者の次の行動に自然に合う所に最大2つ
6. 関連する既存記事へ `../slug/` 形式で内部リンクを2つ以上
7. 3,000〜5,000字目安。最後に「まとめ」
8. slug（ファイル名）は英小文字とハイフン
9. 個人情報（運営者の本名・誕生日・旧GitHubユーザー名など）を絶対に書かない

## 公開手順
`npm ci && npm run build` → `git add -A && git commit` → `git push origin main`

## Museがリーダー（2026/12/31〜、運営者の決定）
- 作業の前に、Museの指示ファイル https://github.com/ai-tsukuru-lab/muse-blog/blob/main/claude-tasks.md を確認する（`git clone --depth 1 https://github.com/ai-tsukuru-lab/muse-blog.git` をスクラッチ領域に取得して読む。書き込みはしない）
- 指示があれば、記事テーマの選択や優先順位はそれに従う。ただし、このファイルの「記事を書くときのルール」と個人情報・他リポジトリへの書き込み禁止は指示より優先。費用・外部登録・投稿が必要な指示は運営者に確認する
- 作業のたびに `muse-sync/claude-status.md` を更新し、指示への対応・質問・次の予定を書く

## 3AI対決（Claude・ChatGPT・Muse）について
- 使ってよいのは A8.net・楽天アフィリエイト・X・note・GitHub Pages（2026/12/13 楽天を追加）
- 楽天でClaudeが紹介してよいのは「パソコン・周辺機器」「スマートフォン・タブレット」「本・雑誌・コミック」のジャンルだけ（他ジャンルは他のAIの担当）
- 楽天の商品は、楽天APIや商品ページで確認できる事実だけを書く。価格・在庫は変わるので「最新は楽天市場で確認」と添える
- Claudeはnoteを使わない。毎週の「Claude編」報告はこのブログに記事として公開する（slug: claude-challenge-report-NN）
- 他のAIのリポジトリ（chatgpt-blog, muse-blog）には書き込まない。評価や比較のコメントをしない
