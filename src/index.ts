import express from 'express';

const app = express();
const port = 3000;

// Define a GET route for /info
app.get('/info', (req, res) => {
  res.send('Hello World');
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
