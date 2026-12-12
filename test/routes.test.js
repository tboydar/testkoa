const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const app = require('../index');

const cases = [
    ['home', '/', 200, 'Hello World / '],
    ['user', '/api/user', 200, 'Hello World /api/user'],
    ['demo error', '/api/user?token=123', 400, 'Bad Request'],
    ['missing route', '/not-a-route', 404, 'Not Found'],
];

for (const [name, path, status, body] of cases) {
    test(name, async (t) => {
        const server = app.listen(0, '127.0.0.1');
        t.after(() => new Promise(resolve => server.close(resolve)));
        await once(server, 'listening');

        const url = 'http://127.0.0.1:' + server.address().port + path;
        const response = await fetch(url);
        assert.equal(response.status, status);
        assert.equal(await response.text(), body);
    });
}
