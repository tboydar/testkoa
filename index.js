const Koa = require('koa');
const Router = require('koa-router');

const app = new Koa();
const router = Router();

// 設定根路徑的處理函數
router.get('/', async function(ctx) {
    ctx.body = 'Hello World / ';
});

router.get('/api/user', async function(ctx) {

    // 固定測試值只用於示範 HTTP 400。
    if (ctx.query.token == '123')
        ctx.throw(400);

    // 若已經拋出 400 的狀態，接下來的程式不會被執行
    ctx.body = 'Hello World ' + '/api/user';
});

app.use(router.routes());

if (require.main === module) {
    app.listen(process.env.PORT || 3000, function() {
        console.log('Koa server listening on port %d', this.address().port);
    });
}

module.exports = app;
