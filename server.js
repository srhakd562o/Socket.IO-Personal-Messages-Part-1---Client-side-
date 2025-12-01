require('dotenv').config();
const express = require('express');
const path = require('path');
const http = require('http');
const sequelize = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');
const initSocket = require('./socket-io/index');

const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

// Views
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'login.html')));
app.get('/signup', (req, res) => res.sendFile(path.join(__dirname, 'views', 'signup.html')));
app.get('/tracker', (req, res) => res.sendFile(path.join(__dirname, 'views', 'chat.html')));

// Initialize Socket.IO
initSocket(server);

// Sync DB and start server
sequelize.sync({ alter: true })
  .then(() => console.log('Database connected successfully'))
  .catch(err => console.error('Database connection failed:', err));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
