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

## 手動操作

`npm start` 和 [Procfile](Procfile) 都會執行 `node index.js`。連接埠取自 `PORT`，未設定時為 `3000`。請在受控的本機環境測試，並在結束後按 Ctrl+C 關閉服務。

[路由程式](index.js) 只做固定值比較，缺少查詢參數也會收到一般回應。這個條件用來示範錯誤處理，無法驗證使用者身分。測試時請勿把真實憑證放入網址。

本範例保留 2018 年的 Koa 2 路由寫法。[鎖定檔](package-lock.json) 將 `koa-router` 標示為已棄用，若要開發新服務，請另外評估路由套件。
