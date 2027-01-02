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
    // 2027-01-02 一時停止：A8は広告素材の文言変更が禁止。A8が発行したテキスト素材のコードが届くまで、公式サイトへの通常リンクにする（A8リンクは a8url に保管）
    xserver:   { name: "エックスサーバー",   url: "", a8url: "https://px.a8.net/svt/ejp?a8mat=4BIH38+2Z6SY+CO4+61C2Q", pixel: "https://www17.a8.net/0.gif?a8mat=4BIH38+2Z6SY+CO4+61C2Q", fallback: "https://www.xserver.ne.jp/" },
    conoha:    { name: "ConoHa WING",       url: "", fallback: "https://www.conoha.jp/wing/" },
    xdomain:   { name: "Xserverドメイン",    url: "", fallback: "https://www.xdomain.ne.jp/" },
    onamae:    { name: "お名前.com",         url: "", fallback: "https://www.onamae.com/" },
    techacademy: { name: "テックアカデミー", url: "", fallback: "https://techacademy.jp/" },
  },
  // ★ Google Search Console の確認コード（任意）
  googleSiteVerification: "NC4nRmUTscolHFxGi64_HcZ_E_vMfhxMO1PMQaUfYP8",
};
