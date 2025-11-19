const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Hello from security-pipeline-example!'));
app.get('/test', (req, res) => res.json({ ok: true }));

app.listen(port, () => {
  console.log(`App listening on http://localhost:${port}`);
});
