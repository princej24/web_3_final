const express = require('express');
const connectDB = require('./db');
const router = require('./routes');

const app = express();

app.use(cors());
app.use(express.json());

// All API routes
app.use('/api', router);

// Health
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 4000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
}).catch((err) => {
  console.error('Failed to start server', err);
  process.exit(1);
});
