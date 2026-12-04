const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const htmlFile = path.join(__dirname, 'ecoclean-moc-iterativo-v2.html');

app.get('/favicon.ico', (_req, res) => {
  res.sendFile(path.join(__dirname, 'favicon.ico'));
});

app.get(['/', '/index.html', '/ecoclean-moc-iterativo-v2.html'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.sendFile(htmlFile);
});

app.use((_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.sendFile(htmlFile);
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
