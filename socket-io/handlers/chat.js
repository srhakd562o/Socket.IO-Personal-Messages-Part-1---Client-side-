const Message = require('../../models/message.model');
const User = require('../../models/user.model');

function chatHandler(io, socket) {
  // Handle incoming chat messages
  socket.on('chat message', async ({ content }) => {
    try {
      const user = await User.findByPk(socket.user.id);
      if (!user) return;

      const message = await Message.create({
        userId: user.id,
        content,
        timestamp: new Date()
      });

      const fullMessage = await Message.findOne({
        where: { id: message.id },
        include: [{ model: User, attributes: ['username'] }]
      });

      io.emit('chat message', fullMessage);
    } catch (err) {
      console.error('Chat handler error:', err);
    }
  });

  // Example: broadcast when a user comes online
  socket.on('user online', (user) => {
    io.emit('online users', { id: user.id, username: user.username });
  });
}

module.exports = chatHandler;
