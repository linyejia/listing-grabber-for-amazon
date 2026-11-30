# Listing Grabber for Amazon

A Manifest V3 browser extension that pulls **every asset of an Amazon listing at its original resolution** — images, A+ content, Brand Story, other variants, videos, and the listing text itself.

Everything runs locally in your browser. No account, no server, no telemetry, no third-party API.

---

## What it does

### Images
- Main image + alt images, A+ content modules, Brand Story, and one image per colour/size variant
- Original uploads are fetched where they exist — often far larger than what the page renders (`Original upload 2000×2000 — the page only displays 500×500`)
- Optional full-gallery fetch for **every** variant, one product page at a time, without your Amazon sign-in; it stops after 5 blocked requests in a row and keeps what it already has
- Download one by one, in a batch, or packed as a single ZIP

### Videos
- Captures `.mp4` and adaptive `HLS` (`.m3u8`) streams **from the network while they play** — including sources that are never written into the DOM
- HLS is downloaded segment by segment, joined and remuxed to a playable MP4 in an offscreen document via [mux.js](https://github.com/videojs/mux.js); if the remux fails the raw TS is saved instead of being lost
- Quality picker (best available or a single rendition), subtitles (`.vtt`) when Amazon exposes them
- Frame-grab a cover when Amazon ships none
- Video library per page with title/creator/duration/quality, CSV export, compact list or large-thumbnail grid, expand to a full tab

### Listing text
- Title, brand, price, rating, review count, bullet points, A+ text
- Copy to clipboard, save as `listing.md` (next to the images of that listing), or export as CSV

### Coverage
22 marketplaces: US, CA, MX, BR, UK, DE, FR, IT, ES, NL, SE, PL, BE, IE, JP, IN, SG, AU, AE, SA, EG, TR — on product pages, creator storefronts, Amazon Live, brand stores, Best Sellers and search results.

### Localisation
English and 简体中文, following the system language with a manual override.

### Diagnostics
A built-in report panel (version, manifest, capture state, per-item failure reasons) you can copy with one click — useful when reporting a bug.

---

## Install

### From source (development / unpacked)
1. Clone this repository.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode**.
4. **Load unpacked** → select the repository root.
5. Open any Amazon page and click the toolbar icon.

There is no build step: the files in this repository are exactly what the browser loads.

> The extension must be listening from the page's first millisecond, so tabs that were already open before it loaded show nothing until you refresh them.

### From the Chrome Web Store

[**Listing Grabber for Amazon**](https://chromewebstore.google.com/detail/listing-grabber-for-amazo/almnjkpdhonfkjieegmjmjfkkmlopkpm) — published as version 3.5.3.

---

## How it works

| File | Role |
| --- | --- |
| `manifest.json` | MV3 manifest: permissions, content scripts, service worker, locales |
| `background.js` | Service worker: network capture (`webRequest`), per-tab state, messaging, download orchestration |
| `probe.js` | `MAIN`-world script injected at `document_start`; observes page requests so capture starts before the first byte |
| `bridge.js` | `ISOLATED`-world relay between the page context and the extension |
| `content.js` | Page scanner: finds video assets, image groups (main / A+ / story / variant), and the listing text |
| `varfetch.js` | `MAIN`-world helper that fetches variant product pages from the page's own context |
| `offscreen.js` / `offscreen.html` | Offscreen document: segment downloader, HLS join, remux to MP4 |
| `popup.js` / `popup.html` | The entire UI (videos / images / listing views, progress, i18n) |
| `i18n.js` | Locale resolution and system-language detection |
| `_locales/{en,zh_CN}` | Message catalogues |
| `vendor/mux.js` | mux.js 7.1.0 (Apache-2.0), bundled unmodified |

Design notes:

- **Capture, then download.** Video URLs are recorded from real playback requests, so links that only exist inside the player's runtime are still found. Nothing is guessed from the DOM alone.
- **Resolution over convenience.** Image URLs from Amazon carry transformation suffixes (`._AC_SL500_.jpg`); the extension strips them back to the original upload and only falls back to the page size when no original exists.
- **Nothing leaves the browser.** Every request goes to Amazon properties you are already browsing. Downloaded files go through `chrome.downloads` into your normal download folder.

---

## Permissions

| Permission | Why |
| --- | --- |
| `webRequest` | Read (never modify) requests to Amazon media hosts to discover video/stream URLs |
| `downloads` | Save videos, images and ZIPs |
| `storage` | Remember per-page libraries, language and UI preferences locally |
| `offscreen` | Join and remux HLS segments without a visible page |
| `host_permissions` | The 22 Amazon marketplaces plus `media-amazon.com` / `ssl-images-amazon.com`, where the actual assets live |

No `cookies`, no `identity`, no remote code, no `eval`.

---

## Privacy

Short version: the extension has no backend. It does not collect, transmit or sell anything, and it does not read your Amazon credentials. See [PRIVACY.md](PRIVACY.md).

---

## Limitations

- Amazon renders only part of its videos per load — refreshing a page often turns up more.
- Full variant galleries cost one product page load per variant (roughly 2 MB and a few seconds each) and can be rate-limited; the extension stops after 5 blocked requests in a row.
- Marketplace-specific layouts change often; DOM selectors are layered with fallbacks, but a redesign can always break a path. The diagnostics panel shows which one failed.

---

## Contributing

Issues and pull requests are welcome. Useful information in a bug report: extension version, marketplace, page type (product / store / Live / search), and the **Diagnostics** report (it contains no personal data — but review it before pasting, as it includes URLs of the page you were on).

---

## License

MIT — see [LICENSE](LICENSE). Bundled third-party code: mux.js 7.1.0, Apache-2.0 (`vendor/LICENSE-mux.js.txt`).

Not affiliated with, endorsed by, or sponsored by Amazon. "Amazon" is a trademark of Amazon.com, Inc. Use responsibly and in line with Amazon's conditions of use and the rights of the content owners.

---

## 中文说明

这是一个 Manifest V3 浏览器扩展，用来把亚马逊 listing 上的**全部素材按原始分辨率**取下来：

- **图片**：主图与副图、A+ 内容、品牌故事（Brand Story）、其他颜色/尺码变体；优先取原始上传尺寸（常常比页面显示的大得多），支持一次抓取全部变体图库，支持打包成 ZIP
- **视频**：从网络请求中捕获 `.mp4` 与 HLS（`.m3u8`）流，分片下载后合并、在浏览器内转封装为可播放 MP4（转封装失败则保留 TS），可选画质与字幕，无封面时可自动截帧，支持整页视频库导出 CSV
- **文案**：标题、品牌、价格、评分、评论数、五点描述、A+ 文本，可复制、存为 `listing.md` 或导出 CSV
- **覆盖** 22 个站点，支持商品页、达人主页、Amazon Live、品牌旗舰店、畅销榜与搜索结果页
- 全程本地运行，不登录、不上传、不接第三方服务，无遥测

安装：`chrome://extensions` → 打开开发者模式 → **加载已解压的扩展程序** → 选择本仓库根目录。无需构建。
