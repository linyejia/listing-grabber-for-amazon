# Privacy Policy — Listing Grabber for Amazon

Last updated: 2026-11-30

## Summary

Listing Grabber for Amazon has no backend. It does not collect, transmit, store remotely, sell or share any user data. Everything it captures stays in your browser and in your own download folder.

## What the extension accesses

- **Amazon pages you visit.** Content scripts run only on the 22 Amazon marketplaces listed in `manifest.json`. They read the rendered page to find image URLs, videos and listing text, and record media requests so streams that only exist at playback time can be found.
- **Amazon media hosts** (`media-amazon.com`, `ssl-images-amazon.com` and the marketplace domains). The extension requests the images and video segments that the page itself already loads.
- **Local browser storage** (`chrome.storage`). Per-page asset libraries, language choice and UI preferences. This never leaves your browser and is removed when you clear the extension's data or uninstall it.

## What the extension does not do

- No account, sign-in, licence check or "activation" call.
- No analytics, telemetry, crash reporting or remote logging.
- No cookies read, no `identity` permission, no access to your Amazon password or session tokens.
- No sales of data, no advertising, no third-party SDKs beyond the bundled mux.js remuxer (which performs no network I/O).
- No executable code fetched from a remote server; the packaged files are all that run.

## Downloads

Files you export are written by the browser's own download manager to the download location you have configured. The extension does not upload them anywhere.

## Diagnostics

The Diagnostics panel builds a report locally from the current tab's state. It is only copied to your clipboard when you press **Copy report** — nothing is sent automatically. The report can contain the URL of the page you were on; review it before sharing it in a public issue.

## Third-party services

None. Requests go only to Amazon domains you are already browsing.

## Changes

Any change to this policy will be committed to this repository, where its history is public.

## Contact

Open an issue at <https://github.com/linyejia/listing-grabber-for-amazon/issues>.

---

## 中文摘要

本扩展没有服务端，不采集、不上传、不出售任何用户数据。所有素材只保存在你的浏览器与本地下载目录。仅在你访问 manifest 声明的 Amazon 站点时读取页面内容与媒体请求，不读取 Cookie、不接触你的账号密码，无统计埋点与远程日志。「诊断」报告只在你点击复制时写入剪贴板，不会自动发送。
