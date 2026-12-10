// Local development entry point. Vercel uses api/index.js as a serverless function.
require('dotenv').config();
const app = require('../api/index');
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Campus Saathi API listening on http://localhost:${port}`);
});
