# CareerPortfolio

🌐 **個人簡歷網站**：<https://ozakboy.github.io/CareerPortfolio/>

## PDF 匯出

`npm run build` 會透過 Chrome 產生 `dist/resume.pdf`，正式站的「匯出 PDF」會直接下載這份履歷。請安裝 Google Chrome 和繁體中文字型（Ubuntu 可安裝 `fonts-noto-cjk`）。Linux 也會自動偵測 `/usr/bin/chromium`，其他位置可用 `CHROME_PATH` 指定瀏覽器執行檔。

開發模式（`npm run dev`）使用瀏覽器列印視窗，選擇「另存為 PDF」即可匯出目前內容。
