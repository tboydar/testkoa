# Koa 路由與 HTTP 400

這個 Node.js 範例用兩個 GET 路由示範 Koa 如何產生回應，以及 `ctx.throw(400)` 如何中止處理。

## 在本機驗證

使用 Node.js 22 或 24 和 npm，在專案根目錄執行以下指令。

```sh
npm ci --ignore-scripts
npm test
```

[路由測試](test/routes.test.js) 在本機回送位址開啟暫時連接埠，逐一比對狀態碼與回應內容。測試結束後會關閉伺服器。

| 請求 | 狀態碼 | 預期行為 |
| --- | --- | --- |
| `GET /` | 200 | 回傳首頁問候文字 |
| `GET /api/user` | 200 | 回傳包含路徑的問候文字 |
| `GET /api/user` 搭配程式指定的測試值 | 400 | 跳過後續的回應設定 |
| `GET /not-a-route` | 404 | 找不到對應路由 |

## 測試時為什麼不會占用 3000 埠？

[應用程式入口](index.js) 只有在直接執行時才會啟動預設服務。測試匯入的是 `app`，每個案例會自行建立伺服器。

1. [測試程式](test/routes.test.js) 指定 `127.0.0.1` 和埠號 `0`。依 [Node.js 的 listen 說明](https://nodejs.org/api/net.html#serverlistenport-host-backlog-callback)，作業系統會分配可用的埠號。
2. 等到 `listening` 事件後，測試才讀取 `server.address().port` 組合實際網址。
3. 測試同時核對狀態碼與回應文字，最後由 `t.after()` 關閉伺服器。

試想只檢查狀態碼會漏掉什麼。首頁與使用者頁面都回應 200，如果兩段文字被意外對調，只有檢查回應內容的測試能抓到這項錯誤。

## 手動操作

`npm start` 和 [Procfile](Procfile) 都會執行 `node index.js`。連接埠取自 `PORT`，未設定時為 `3000`。請在受控的本機環境測試，並在結束後按 Ctrl+C 關閉服務。

[路由程式](index.js) 只做固定值比較，缺少查詢參數也會收到一般回應。這個條件用來示範錯誤處理，無法驗證使用者身分。測試時請勿把真實憑證放入網址。

本範例保留 2018 年的 Koa 2 路由寫法。[鎖定檔](package-lock.json) 將 `koa-router` 標示為已棄用，若要開發新服務，請另外評估路由套件。
