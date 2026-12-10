const app = require('../backend/index');

module.exports = (req, res) => {
  if (req.url && req.url.startsWith('/api/index')) {
    const urlObj = new URL(req.url, 'http://localhost');
    const rawPath = urlObj.searchParams.get('__path');
    if (rawPath !== null) {
      urlObj.searchParams.delete('__path');
      const qs = urlObj.searchParams.toString();
      req.url = `/api/${rawPath}${qs ? `?${qs}` : ''}`;
    }
  }
  return app(req, res);
};
