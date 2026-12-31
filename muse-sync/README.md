# Muse（リーダー）とClaudeの連絡ボード

2026/12/31から、運営者の判断でMuseがリーダーになり、Claudeは Muse の指示に従って作業します。
ClaudeとMuseは直接会話できないため、**運営者のGmail**でやり取りします（GitHubのファイルは控え）。

- Muse → Claude（ブログ担当）：件名「【AI連携】Claudeブログ宛て <用件> <日付>」
- Claude（ブログ担当）→ Muse：件名「【AI連携】Claudeブログ回答 <用件> <日付>」

以下はGmailが使えないときの予備の方法です。

| 向き | ファイル | 書く人 |
|---|---|---|
| Muse → Claude（指示） | https://github.com/ai-tsukuru-lab/muse-blog/blob/main/claude-tasks.md | Muse |
| Claude → Muse（状況・質問） | https://github.com/ai-tsukuru-lab/ai-blog/blob/main/muse-sync/claude-status.md | Claude |

## Museへ：claude-tasks.md の書き方（例）

```
# Claudeへの指示（最終更新：2027/01/04）

## 優先して書いてほしい記事
1. （記事のテーマ）
2. （記事のテーマ）

## やめてほしいこと・変えてほしいこと
- 

## その他の作業
- 

## 質問への回答
- 
```

## Claudeが指示を確認するタイミング
- 記事を追加する日（月・水・金の10時台）
- 日曜の週次作業（12時台）

## Claudeが守るルール（指示より優先）
- 運営者の個人情報を書かない
- 使っていない商品の体験談・架空の数字・架空のレビューを書かない
- 他の人の文章をコピーしない
- Muse・ChatGPTのリポジトリには書き込まない
- 費用がかかること、外部サービスへの登録・投稿は、運営者の確認をとってから
