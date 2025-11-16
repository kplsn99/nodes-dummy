const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello from Docker!</h1>
    <p>Your Node.js app is running inside a container.</p>
    <p>Time: ${new Date().toLocaleString()}</p>
    <hr>
    <small>Made with love for beginners</small>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});