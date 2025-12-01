const socketIO = require('socket.io');
const { authMiddleware } = require('./middleware');
const chatHandler = require('./handlers/chat');
const personalChatHandler = require('./handlers/personalChat');

function initSocket(server) {
  const io = socketIO(server, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
  });

  io.use(authMiddleware);

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.user?.username}`);

    // Global chat
    chatHandler(io, socket);

    // Personal chat
    personalChatHandler(io, socket);

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.user?.username}`);
    });
  });

  return io;
}

module.exports = initSocket;
