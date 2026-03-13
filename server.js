require('dotenv').config();
const express = require('express');
const routes = require('./routes/APIRoutes');
const helper = require('./controllers/helper.js');
const app = express();
const PORT = process.env.PORT || 3000;
// Middleware: parse request body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Middleware: timeout bảo vệ
app.use((req, res, next) => {
  req.setTimeout(1000 * 45, () => {
    if (!res.headersSent) {
      return res.status(408).json(helper.APIReturn(1, 'Request timeout'));
    }
  });
  next();
});
// Middleware: route handler
routes(app);
// Middleware: fallback 404
app.use((req, res) => {
  res.status(404).json(helper.APIReturn(1, 'Route not found'));
});
// Start server
app.listen(PORT, () => {
  console.log(` Vault API started on http://localhost:${PORT}`);
});