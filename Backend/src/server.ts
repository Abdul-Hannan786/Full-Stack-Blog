// Node Modules
import express from 'express';
import config from '@/config';

// Express app initial
const app = express();

app.get('/', (req, res) => {
  res.json({
    message: 'Hello World',
  });
});

app.listen(config.PORT, () => {
  console.log(`Server running: http://localhost:${config.PORT}`);
});
