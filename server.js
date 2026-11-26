
const express = require('express');
const app = express();

const PORT = 3000;

// API route: handles both /api and /api/:date
app.get(['/api', '/api/:date'], (req, res) => {
  let date;

  if (req.params.date === undefined) {
    date = new Date();
  } else if (/^-?\d+$/.test(req.params.date)) {
    date = new Date(Number(req.params.date));
  } else {
    date = new Date(req.params.date);
  }

  if (isNaN(date.getTime())) {
    return res.json({
      error: 'Invalid Date'
    });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Start server
app.listen(8000, () => {
  console.log('Server listening on port 8000');
});
