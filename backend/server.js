const express   = require('express');
const dotenv    = require('dotenv');
const cors      = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());

app.use('/api/auth',   require('./routes/auth'));
app.use('/api/alumni', require('./routes/alumni'));

app.get('/', (req, res) => {
  res.json({ message: '✅ Alumni Management API Running!', port: process.env.PORT });
});

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('');
  console.log('╔═══════════════════════════════════════╗');
  console.log('║     Alumni Management System          ║');
  console.log('╠═══════════════════════════════════════╣');
  console.log(`║  Server : http://localhost:${PORT}        ║`);
  console.log('╚═══════════════════════════════════════╝');
  console.log('');
  console.log('  POST  /api/auth/register');
  console.log('  POST  /api/auth/login');
  console.log('  GET   /api/alumni');
  console.log('  POST  /api/alumni');
  console.log('  GET   /api/alumni/search');
  console.log('');
});
