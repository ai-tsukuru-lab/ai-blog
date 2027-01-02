// サイト設定。公開前に ★ の項目を書き換えてください。
export default {
  title: "AIつくるラボ",
  tagline: "非エンジニアがAIで「作って公開する」ための実践ガイド",
  // ★ GitHub Pages の URL（例: https://<ユーザー名>.github.io/ai-blog）。独自ドメインならそのURL
  baseUrl: "https://ai-tsukuru-lab.github.io/ai-blog",
  author: "AIつくるラボ編集部",
  lang: "ja",
  // ★ アフィリエイトリンク。ASPで提携したら発行されたURLを貼るだけで全記事に反映されます。
  //   空文字のままなら、ボタンは公式サイトへの通常リンクとして表示されます。
  affiliates: {
    // エックスサーバー：A8通常広告用テキスト素材015の元のコードを a8/xserver-text-015.html に保存し、1字も変えずに埋め込む（A8は文言変更禁止。2027-01-02 運営者承認）
    xserver:   { name: "エックスサーバー", a8html: "a8/xserver-text-015.html", fallback: "https://www.xserver.ne.jp/" },
    conoha:    { name: "ConoHa WING",       url: "", fallback: "https://www.conoha.jp/wing/" },
    xdomain:   { name: "Xserverドメイン",    url: "", fallback: "https://www.xdomain.ne.jp/" },
    onamae:    { name: "お名前.com",         url: "", fallback: "https://www.onamae.com/" },
    techacademy: { name: "テックアカデミー", url: "", fallback: "https://techacademy.jp/" },
  },
  // ★ Google Search Console の確認コード（任意）
  googleSiteVerification: "NC4nRmUTscolHFxGi64_HcZ_E_vMfhxMO1PMQaUfYP8",
};
