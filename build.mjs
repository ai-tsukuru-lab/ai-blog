// 静的サイトジェネレーター: content/*.md → docs/（GitHub Pages で公開）
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import cfg from "./site.config.mjs";

const SRC = "content";
const OUT = "docs";
const base = cfg.baseUrl.replace(/\/$/, "");
const basePath = new URL(base).pathname.replace(/\/$/, ""); // サブパス配信対応

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// {{aff:key}} → アフィリエイトボタン
function affButton(key, label) {
  const a = cfg.affiliates[key];
  if (!a) throw new Error(`unknown affiliate key: ${key}`);
  if (a.a8html) return `<p class="cta cta-a8">${fs.readFileSync(a.a8html, "utf8")}</p>`; // A8素材はそのまま（文言・コードを改変しない）
  const href = a.url || a.fallback;
  const rel = a.url ? "sponsored noopener" : "noopener";
  const pixel = a.url && a.pixel ? `<img src="${esc(a.pixel)}" width="1" height="1" alt="" style="border:0">` : "";
  return `<p class="cta"><a class="btn" href="${esc(href)}" rel="${rel}" target="_blank">${esc(label || a.name + "の公式サイトを見る")} →</a>${pixel}</p>`;
}
const expand = (md) =>
  md.replace(/\{\{aff:([a-z_]+)(?:\|([^}]+))?\}\}/g, (_, k, l) => affButton(k, l));

function layout({ title, description, body, url, isArticle, date }) {
  const fullTitle = title === cfg.title ? title : `${title}｜${cfg.title}`;
  const ld = isArticle
    ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: title, datePublished: date, author: { "@type": "Organization", name: cfg.author }, description })}</script>`
    : "";
  return `<!doctype html>
<html lang="${cfg.lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(fullTitle)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}"><meta property="og:type" content="${isArticle ? "article" : "website"}">
<meta property="og:image" content="${base}/og.png"><meta property="og:site_name" content="${esc(cfg.title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${base}/og.png">
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">` : ""}
<link rel="alternate" type="application/rss+xml" href="${basePath}/feed.xml">
<link rel="stylesheet" href="${basePath}/style.css">${ld}
</head><body>
<header class="site"><div class="wrap"><a class="logo" href="${basePath}/">${esc(cfg.title)}</a><span class="tag">${esc(cfg.tagline)}</span></div></header>
<main class="wrap">${body}</main>
<footer class="site"><div class="wrap">
<p class="pr">当サイトはアフィリエイト広告を利用しています。</p>
<nav><a href="${basePath}/about/">運営者情報</a> · <a href="${basePath}/privacy/">プライバシーポリシー・免責事項</a> · <a href="${basePath}/feed.xml">RSS</a></nav>
<p>© ${new Date().getFullYear()} ${esc(cfg.title)}</p></div></footer>
</body></html>`;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.copyFileSync("assets/style.css", `${OUT}/style.css`);
fs.copyFileSync("assets/og.png", `${OUT}/og.png`);
fs.cpSync("assets/img", `${OUT}/img`, { recursive: true });
fs.writeFileSync(`${OUT}/.nojekyll`, "");

const posts = [];
const pages = [];
for (const f of fs.readdirSync(SRC).filter((f) => f.endsWith(".md"))) {
  const { data, content } = matter(fs.readFileSync(path.join(SRC, f), "utf8"));
  if (data.draft) continue;
  const slug = data.slug || f.replace(/\.md$/, "");
  const item = { ...data, slug, html: marked.parse(expand(content)), date: data.date ? new Date(data.date).toISOString().slice(0, 10) : null };
  (data.page ? pages : posts).push(item);
}
posts.sort((a, b) => (a.date < b.date ? 1 : -1));


const THUMB = {
  "image-not-showing-checklist":"fix","fix-mobile-layout":"fix","fix-html-mojibake":"fix",
  "claude-challenge-report-01":"report","claude-challenge-report-02":"report","claude-challenge-report-03":"report",
  "custom-domain-email":"server","free-hosting-vs-rental-server":"server","upload-ai-site-rental-server":"server",
  "how-to-choose-domain-name":"server","custom-domain-github-pages":"server","start-affiliate-blog":"money",
  "github-pages-to-wordpress":"wordpress","choose-wordpress-theme":"wordpress","wordpress-initial-settings":"wordpress","start-wordpress-blog":"wordpress",
  "github-pages-404-checklist":"github","add-contact-form-google-forms":"github","github-pages-free-publish":"github",
  "ai-website-prompt-template":"ai","learn-programming-in-ai-era":"ai",
};
const thumbOf = (slug) => `${basePath}/img/thumb-${THUMB[slug] || "ai"}.svg`;

const write = (slug, html) => {
  fs.mkdirSync(`${OUT}/${slug}`, { recursive: true });
  fs.writeFileSync(`${OUT}/${slug}/index.html`, html);
};

for (const p of posts) {
  const url = `${base}/${p.slug}/`;
  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 4)
    .map((x) => `<li><a href="${basePath}/${x.slug}/">${esc(x.title)}</a></li>`).join("");
  const body = `<article>
<p class="meta"><span class="badge">PR</span> ${p.date}${p.updated ? `（更新 ${new Date(p.updated).toISOString().slice(0, 10)}）` : ""}</p>
<h1>${esc(p.title)}</h1>
<figure class="eyecatch"><img src="${thumbOf(p.slug)}" alt="" width="1200" height="630"></figure>
${p.html}
<p class="share"><a href="https://x.com/intent/post?text=${encodeURIComponent(p.title)}&url=${encodeURIComponent(url)}" target="_blank" rel="noopener">Xでシェア</a></p>
</article>
<aside><h2>あわせて読みたい</h2><ul>${related}</ul></aside>`;
  write(p.slug, layout({ title: p.title, description: p.description, body, url, isArticle: true, date: p.date }));
}
for (const p of pages) {
  write(p.slug, layout({ title: p.title, description: p.description || p.title, body: `<article><h1>${esc(p.title)}</h1>${p.html}</article>`, url: `${base}/${p.slug}/` }));
}

const list = posts.map((p) => `<li class="card"><a href="${basePath}/${p.slug}/"><img class="thumb" src="${thumbOf(p.slug)}" alt="" width="1200" height="630" loading="lazy"><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="meta">${p.date}</span></a></li>`).join("");
fs.writeFileSync(`${OUT}/index.html`, layout({ title: cfg.title, description: cfg.tagline, url: `${base}/`, body: `<section class="hero"><h1>${esc(cfg.tagline)}</h1><p>プログラミング未経験でも、AIに手伝ってもらえばWebサイトやツールを作って公開できます。手順を一つずつ、つまずきやすい所まで解説します。</p><img class="hero-visual" src="${basePath}/img/hero.svg" alt="AIに頼んで作り、公開するまでの流れ" width="1200" height="520"><ul class="quicklinks"><li><a href="${basePath}/github-pages-free-publish/">まず無料で公開</a></li><li><a href="${basePath}/start-wordpress-blog/">WordPressで始める</a></li><li><a href="${basePath}/image-not-showing-checklist/">画像が出ないとき</a></li><li><a href="${basePath}/start-affiliate-blog/">収益化の始め方</a></li></ul></section><ul class="cards">${list}</ul>` }));

// 404
fs.writeFileSync(`${OUT}/404.html`, layout({ title: "ページが見つかりません", description: "404", url: `${base}/404.html`, body: `<article><h1>ページが見つかりません</h1><p><a href="${basePath}/">トップへ戻る</a></p></article>` }));

// sitemap / robots / RSS
const urls = [`${base}/`, ...posts.map((p) => `${base}/${p.slug}/`), ...pages.map((p) => `${base}/${p.slug}/`)];
fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${u}</loc></url>`).join("")}</urlset>`);
fs.writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
fs.writeFileSync(`${OUT}/feed.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(cfg.title)}</title><link>${base}/</link><description>${esc(cfg.tagline)}</description>${posts.map((p) => `<item><title>${esc(p.title)}</title><link>${base}/${p.slug}/</link><guid>${base}/${p.slug}/</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join("")}</channel></rss>`);

console.log(`built ${posts.length} posts, ${pages.length} pages → ${OUT}/`);
