const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    createProxyMiddleware({
      pathFilter: '/admin',
      target: 'http://localhost:8000',
      changeOrigin: true,
      ws: true,
    }),
  );
};
